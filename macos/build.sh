#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
project="$PWD"
native="$project/macos"
transcriber="${TRANSCRIBER_APP:-$HOME/Documents/ChatGPT/Transcriber/dist/Transcriber.app}"
resources="$transcriber/Contents/Resources"
frameworks="$transcriber/Contents/Frameworks"
model="${WHISPER_MODEL_PATH:-$native/.build/models/ggml-small.en-q8_0.bin}"
for file in "$resources/decoder" "$frameworks/whisper.framework/whisper"; do
  [[ -f "$file" ]] || { echo "Не найден локальный ресурс: $file. Задайте TRANSCRIBER_APP." >&2; exit 1; }
done
mkdir -p "$native/.build/module-cache" "$project/dist"
app="$project/dist/Lingua FM.app/Contents"
mkdir -p "$app"/{MacOS,Resources/Web,Frameworks}
cp "$native/Info.plist" "$app/Info.plist"
ditto "$frameworks/whisper.framework" "$app/Frameworks/whisper.framework"
cp "$resources/decoder" "$resources/COPYING.LGPLv2.1" "$native/ThirdParty.md" "$app/Resources/"
# Verify the English-only Q8_0 model before packaging it.
[[ -f "$model" ]] || { echo "Не найдена модель small.en Q8_0. Задайте WHISPER_MODEL_PATH." >&2; exit 1; }
printf '%s  %s\n' '67a179f608ea6114bd3fdb9060e762b588a3fb3bd00c4387971be4d177958067' "$model" | shasum -a 256 -c -
cp -c "$model" "$app/Resources/ggml-small.en-q8_0.bin" 2>/dev/null ||
  cp "$model" "$app/Resources/ggml-small.en-q8_0.bin"
# Updating an existing build must remove the superseded bundled model.
rm -f -- "$app/Resources/ggml-large-v3-turbo-q8_0.bin"
clang++ -O2 -arch arm64 -std=c++17 -mmacosx-version-min=26.0 -F "$frameworks" -framework whisper \
  -Wl,-rpath,@executable_path/../Frameworks "$native/Sources/Recognize.cpp" -o "$app/Resources/recognize"
for folder in assets course data exam-data; do ditto "$project/$folder" "$app/Resources/Web/$folder"; done
find "$project" -maxdepth 1 -type f \( -name '*.js' -o -name '*.css' -o -name '*.html' \) -exec cp {} "$app/Resources/Web/" \;
cp "$native/native-course.css" "$app/Resources/Web/"
ditto "$native/Companion" "$app/Resources/Companion"
cp "$native/course-companion.js" "$app/Resources/"
node "$native/export-tasks.mjs" "$app/Resources/voice-tasks.json"
swiftc -O -swift-version 5 -target arm64-apple-macosx26.0 -module-cache-path "$native/.build/module-cache" \
  -parse-as-library "$native"/Sources/*.swift -o "$app/MacOS/LinguaFM"
swift -module-cache-path "$native/.build/module-cache" "$native/MakeIcon.swift" "$native/.build/AppIcon.iconset"
iconutil -c icns "$native/.build/AppIcon.iconset" -o "$app/Resources/AppIcon.icns"
for binary in "$app/Resources/decoder" "$app/Resources/recognize" "$app/Frameworks/whisper.framework" "$app/.."; do
  codesign --force --sign - "$binary"
done
codesign --verify --deep --strict "$app/.."
echo "$app/.."
