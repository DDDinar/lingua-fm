#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
project="$PWD"
native="$project/macos"
transcriber="${TRANSCRIBER_APP:-$HOME/Documents/ChatGPT/Transcriber/dist/Transcriber.app}"
resources="$transcriber/Contents/Resources"
frameworks="$transcriber/Contents/Frameworks"
for file in "$resources/decoder" "$resources/ggml-large-v3-turbo-q8_0.bin" "$frameworks/whisper.framework/whisper"; do
  [[ -f "$file" ]] || { echo "Не найден локальный ресурс: $file. Задайте TRANSCRIBER_APP." >&2; exit 1; }
done
mkdir -p "$native/.build/module-cache" "$project/dist"
app="$project/dist/Lingua FM.app/Contents"
mkdir -p "$app"/{MacOS,Resources/Web,Frameworks}
cp "$native/Info.plist" "$app/Info.plist"
ditto "$frameworks/whisper.framework" "$app/Frameworks/whisper.framework"
cp "$resources/decoder" "$resources/COPYING.LGPLv2.1" "$native/ThirdParty.md" "$app/Resources/"
# APFS cloning reuses the already downloaded weights without a network request.
if [[ ! -f "$app/Resources/ggml-large-v3-turbo-q8_0.bin" ]]; then
  cp -c "$resources/ggml-large-v3-turbo-q8_0.bin" "$app/Resources/" 2>/dev/null ||
    cp "$resources/ggml-large-v3-turbo-q8_0.bin" "$app/Resources/"
fi
clang++ -O2 -arch arm64 -std=c++17 -mmacosx-version-min=26.0 -F "$frameworks" -framework whisper \
  -Wl,-rpath,@executable_path/../Frameworks "$native/Sources/Recognize.cpp" -o "$app/Resources/recognize"
for folder in assets course data exam-data; do ditto "$project/$folder" "$app/Resources/Web/$folder"; done
find "$project" -maxdepth 1 -type f \( -name '*.js' -o -name '*.css' -o -name '*.html' \) -exec cp {} "$app/Resources/Web/" \;
cp "$native/native-course.css" "$app/Resources/Web/"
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
