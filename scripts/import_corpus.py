"""Rebuild the reading library using Python's standard library. See data/CORPUS.md."""
import argparse
import hashlib
import html
import json
import re
import tempfile
import urllib.parse
import urllib.request
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PG = "https://www.gutenberg.org/cache/epub/{0}/pg{0}-images.html"
BOOKS = {
    11: ("Alice’s Adventures in Wonderland", "Lewis Carroll", 1865, "Алиса пытается понять правила Страны чудес."),
    45: ("Anne of Green Gables", "Lucy Maud Montgomery", 1908, "Энн осваивается на острове Принца Эдуарда и учится ладить с соседями."),
    146: ("A Little Princess", "Frances Hodgson Burnett", 1905, "История Сары Кру в лондонском пансионе."),
    1342: ("Pride and Prejudice", "Jane Austen", 1813, "Английские семьи обсуждают репутацию, деньги и брак."),
    27805: ("The Wind in the Willows", "Kenneth Grahame", 1908, "Приключения друзей, которые живут у реки."),
}
PRESIDENTS = 4938
COWBOYS = 21300
CAROLS = 72492
ED_REV = 1022938467
WIKI_API = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(
    action="query", format="json", prop="revisions", revids=ED_REV, rvprop="content", rvslots="main",
))
OFFICIAL = {
    "sintel": "https://durian.blender.org/wp-content/content/subtitles/sintel_{0}.srt",
    "tears": "https://download.blender.org/demo/movies/ToS/subtitles/TOS-{0}.srt",
}

def source_files():
    for number in [PRESIDENTS, COWBOYS, CAROLS, *BOOKS]:
        yield f"{number}.html", PG.format(number), 1_500_000
    for slug, pattern in OFFICIAL.items():
        for lang in ["en", "ru"]:
            yield f"{slug}-{lang}.srt", pattern.format(lang), 50_000
    yield "elephants-en.srt", WIKI_API, 90_000

def download(directory):
    # The sum of byte ceilings stays under 13 MB, even without Content-Length.
    for name, url, limit in source_files():
        path = directory / name
        if path.exists():
            continue
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Lingua FM source importer)"})
        with urllib.request.urlopen(request, timeout=30) as response:
            if int(response.headers.get("Content-Length", 0)) > limit:
                raise ValueError(f"Oversize response for {name}")
            data = response.read(limit + 1)
        if len(data) > limit:
            raise ValueError(f"Byte cap exceeded for {name}")
        if url == WIKI_API:
            page = next(iter(json.loads(data)["query"]["pages"].values()))
            data = page["revisions"][0]["slots"]["main"]["*"].encode()
        path.write_bytes(data)

def compact(text):
    return " ".join(text.split())

def word_list(text):
    return re.findall(r"[A-Za-z]+(?:[’'-][A-Za-z]+)*|[0-9]+", text)

def identity(text):
    return " ".join(w.lower().replace("’", "'") for w in word_list(text))

# Discard publishing matter, obsolete slurs, and passages about weapons or violence.
UNSUITABLE = re.compile(
    r"\b(?:gun\w*|rifle\w*|pistol\w*|revolver\w*|weapon\w*|bomb\w*|grenade\w*|"
    r"cannon\w*|dynamite|missiles?|ammunition|shoot\w*|shot\w*|bullets?|swords?|"
    r"knives|knife|bayonets?|blade\w*|dagger\w*|explosi\w*|detonat\w*|assassin\w*|"
    r"kill\w*|homicide\w*|suicid\w*|slaughter\w*|murder\w*|poison\w*|"
    r"scalp\w*|lynch\w*|redskins?|savages?|negro\w*|nigg\w*|squaws?|injuns?|"
    r"red (?:man|men)|half[- ]breed\w*|heathens?|coolies?|fuck\w*|shit\w*|bitch\w*|jerk|"
    r"copyright|gutenberg|illustration|transcriber|prepared for delivery|"
    r"presidential inaugural committee|footnote|applause|cheering|laughter)\b", re.I
)
ABBREVIATION = re.compile(r"(?:\b(?:Mr|Mrs|Ms|Dr|St|Jr|Sr|Prof|Gen|Hon|Rev|etc|vs)|\b[A-Z]|(?:[A-Z]\.)+[A-Z])\.$", re.I)
BOUNDARY = re.compile(r"""[.!?]+[”’"')]*\s+(?=[“‘"'(]*[A-Z])""")
IGNORED = {"caption", "footnote", "footnotes", "pagenum", "figcenter", "pgshow", "toc", "transnote"}
VOID = {"br", "img", "meta", "link", "hr", "input", "source", "wbr", "area", "base", "embed", "param", "track", "col"}

class Blocks(HTMLParser):
    """Emit headings, prose and verse stanzas. Ignore page numbers and picture captions."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.capture = None
        self.content = []
        self.rows = []
        self.anchor = ""
        self.finished = False

    def handle_starttag(self, tag, attrs):
        if self.finished:
            return
        attrs = dict(attrs)
        ident = attrs.get("id", "")
        if ident.startswith("pg-footer"):
            self.finished = True
            return
        classes = set(attrs.get("class", "").split())
        hidden = bool(classes & IGNORED) or tag in {"figure", "table", "style", "script", "pre", "sup", "audio"}
        if self.stack and self.stack[-1][1]:
            hidden = True
        if tag in VOID:
            if self.capture and not hidden and tag == "br":
                self.content.append("\n")
            return
        self.stack.append((tag, hidden))
        if ident and re.fullmatch(r"chap\d+|chapter_[ivxlcdm]+|link2H(?:_4_|CH)\d+|[IVX]+|page\d+", ident, re.I):
            self.anchor = ident
        if hidden:
            return
        if tag == "h2" and ident:
            self.anchor = ident
        if self.capture:
            if "verse" in classes:
                self.content.append("\n")
            return
        if tag in {"h2", "h3", "h4", "p"} or "stanza" in classes:
            self.capture = (len(self.stack), "stanza" if "stanza" in classes else tag, classes)
            self.content = []

    def handle_data(self, data):
        if not self.finished and self.capture and not self.stack[-1][1]:
            self.content.append(data)

    def handle_endtag(self, tag):
        if self.finished or tag in VOID:
            return
        if not self.stack or self.stack[-1][0] != tag:
            return
        if self.capture and self.capture[0] == len(self.stack):
            _, kind, classes = self.capture
            self.rows.append((kind, classes, self.anchor, "".join(self.content)))
            self.capture = None
        self.stack.pop()

def sentences(paragraph):
    text = compact(paragraph)
    start = 0
    for boundary in BOUNDARY.finditer(text):
        end = boundary.end()
        if ABBREVIATION.search(text[start:end].strip(' ”’"\')')):
            continue
        yield text[start:end].strip()
        start = end
    yield text[start:].strip()

def clean(text, stanza=False):
    text = compact(text)
    if not text or UNSUITABLE.search(text) or not 2 <= len(word_list(text)) <= 65:
        return None
    if re.search(r"[<>\[\]{}_*|]|\.{2,}|…|\b[A-Za-z]{3,}-\s+[a-z]{2,}|\(p\.\s*\d", text):
        return None
    if not stanza and not re.search(r"""[.?!][”’"')]*$""", text):
        return None
    if not stanza and not re.match(r"""^[“‘"'(]*[A-Z]""", text):
        return None
    if re.search(r"\b[A-Z]{5,}\b", text) or len(text) > 510:
        return None
    if text.count("(") != text.count(")"):
        return None
    # Dialogue excerpts may start or end inside a paragraph-length quotation.
    # Remove orphaned outside quote marks only, never add or invent wording.
    if text.startswith(('“', '"')) and (text.count("“") > text.count("”") or text.count('"') % 2):
        text = text[1:]
    if text.endswith(('”', '"')) and (text.count("”") > text.count("“") or text.count('"') % 2):
        text = text[:-1]
    if text.count("“") != text.count("”") or text.count('"') % 2:
        return None
    return text if len(text) >= 5 else None

class Collection:
    def __init__(self):
        self.works = {}
        self.seen = set()

    def work(self, key, kind, title, by, year, url, context, **credit):
        self.works.setdefault(key, dict(kind=kind, title=title, by=by, year=year, url=url, context=context, **credit, sections={}))
        return key

    def add(self, key, anchor, section, text, ru="", stanza=False):
        text = clean(text, stanza)
        if not text:
            return
        normal = identity(text)
        if normal in self.seen:
            return
        self.seen.add(normal)
        passage_id = hashlib.sha256((key + "|" + normal).encode()).hexdigest()[:14]
        row = [passage_id, text]
        if ru:
            row.append(ru)
        self.works[key]["sections"].setdefault((anchor, section), []).append(row)

    def limit_book(self, key, limit=450):
        sections = self.works[key]["sections"]
        rows = [r for phrases in sections.values() for r in phrases]
        if len(rows) <= limit:
            return
        # Even coverage of chapters with deliberate representation of short and long prose.
        buckets = [[], [], []]
        for row in rows:
            length = len(word_list(row[1]))
            buckets[0 if length <= 7 else 1 if length <= 20 else 2].append(row)
        keep = set()
        for bucket, n in zip(buckets, [limit//5, limit//2, limit-limit//5-limit//2]):
            for i in range(min(n, len(bucket))):
                keep.add(bucket[i * len(bucket) // min(n, len(bucket))][0])
        for section in list(sections):
            sections[section] = [row for row in sections[section] if row[0] in keep]
            if not sections[section]:
                del sections[section]

def books(collection, n, blocks):
    title, author, year, context = BOOKS[n]
    key = collection.work(str(n), "literature", title, author, year, PG.format(n), context)
    current = None
    for kind, _, anchor, raw in blocks:
        text = compact(raw)
        if n in (11, 45, 1342) and kind == "h2":
            chapter = re.search(r"chapter\s+([IVXLCDM]+)\b", text, re.I)
            if chapter:
                current = (anchor, "Глава " + chapter[1].upper())
        elif n == 146 and kind == "h3" and text.isdigit():
            current = (f"chap{int(text):02}", "Глава " + text)
        elif n == 27805 and kind == "h2" and re.fullmatch("[IVX]+", text):
            current = (text, "Глава " + text)
        if current and kind == "p":
            for sentence in sentences(raw):
                collection.add(key, *current, sentence)
    collection.limit_book(key)

def speeches(collection, blocks):
    addresses = 0
    key = None
    for kind, _, anchor, raw in blocks:
        text = compact(raw)
        if kind == "h2" and re.search(r"Inaugural Address\b", text):
            match = re.match(r"^(.+?)[, ]+((?:(?:First|Second|Third|Fourth) )?Inaugural Address)\b", text)
            if not match:
                raise ValueError("Unrecognised address: " + text)
            year = 1789 + 4 * addresses
            stated = re.search(r"\b(1[789]\d{2}|20\d{2})$", text)
            if stated and int(stated[1]) != year:
                raise ValueError("Check date: " + text)
            addresses += 1
            by, title = match.groups()
            source = PG.format(PRESIDENTS) + (("#" + anchor) if anchor.startswith("link2H_4") else "")
            key = collection.work(f"inaugural-{year}", "speech", title, by, year, source,
                                  "Инаугурационная речь президента США. Исторический пример публичного обращения.")
            continue
        if key and kind == "p" and not re.search(r"Text of President|prepared for delivery|\[|\]|applause", text, re.I):
            for sentence in sentences(text):
                collection.add(key, "", "Инаугурационное обращение", sentence)
    assert addresses == 57

WESTERN_SONGS = {
    "the days of forty-nine", "joe bowers", "the cowboy's dream", "the cowboy's life", "the kansas line",
    "the cowman's prayer", "the miner's song", "poor lonesome cowboy", "a home on the range",
    "when work is done this fall", "the old chisholm trail", "love in disguise", "young companions",
    "whoopee ti yi yo, git along little dogies", "the cowboy", "hard times", "mississippi girls",
    "the old man under the hill", "the crooked trail to holbrook", "only a cowboy", "the trail to mexico",
    "the horse wrangler", "the zebra dun", "little joe, the wrangler", "the dreary black hills",
    "the little old sod shanty", "the last longhorn", "the arizona boys and girls", "the texas cowboy",
    "the dreary, dreary life", "the rambling cowboy", "the cowgirl", "the shanty boy", "sweet betsy from pike",
    "the range riders",
}

def songs(collection, n, blocks):
    key = None
    stanza_no = 0
    for kind, classes, anchor, raw in blocks:
        text = compact(raw)
        if n == COWBOYS and "tit-song" in classes:
            title = re.sub(r"\[\d+\]", "", text).strip().lower()
            key = None
            if title in WESTERN_SONGS:
                key = collection.work("song-"+identity(title), "music", title.title().replace("'S", "'s"), "Сборник John A. Lomax", 1916,
                                      PG.format(n) + ("#" + anchor if anchor.startswith("page") else ""),
                                      "Американская песня из Cowboy Songs and Other Frontier Ballads. Год относится к дополнению сборника. В стихах встречаются диалектные формы.")
            stanza_no = 0
            continue
        if n == COWBOYS and kind == "h4":
            key = None
        if n == CAROLS and kind == "h2":
            key = None
            if anchor and text and kind == "h2" and not text.isupper() and "Gutenberg" not in text and anchor not in {"FOREWORD","CONTENTS"}:
                text = re.sub(r"\[[A-Z]\]", "", text)
                key = collection.work("carol-"+identity(text), "music", text, "Сборник под редакцией L. Edna Walter", 1922,
                                      PG.format(n)+"#"+anchor, "Английская праздничная песня. Указан год издания песенника Christmas Carols. В тексте встречается старинная лексика.")
            stanza_no = 0
            continue
        if not key or not ((n == COWBOYS and kind == "p" and "\n" in raw.strip()) or (n == CAROLS and kind == "stanza")):
            continue
        stanza = re.sub(r"^(?:\d+\.|Chorus\.)\s*", "", text, flags=re.I)
        if not stanza:
            continue
        stanza_no += 1
        collection.add(key, "", f"Строфа {stanza_no}", stanza, stanza=True)

def subtitles(path):
    result = {}
    for block in re.split(r"\n\s*\n", path.read_text(encoding="utf-8-sig").strip()):
        lines = block.splitlines()
        if len(lines) < 3 or " --> " not in lines[1]:
            continue
        time = lines[1].strip()
        result[time] = compact(html.unescape(re.sub(r"<[^>]*>", "", " ".join(lines[2:]))))
    return result

def films(collection, directory):
    for slug, title, year, site in [
        ("sintel", "Sintel", 2010, "https://durian.blender.org/download/"),
        ("tears", "Tears of Steel", 2012, "https://mango.blender.org/download/"),
        ("elephants", "Elephants Dream", 2006, "https://commons.wikimedia.org/wiki/Special:PermanentLink/"+str(ED_REV)),
    ]:
        elephants = slug == "elephants"
        credit = "© copyright Blender Foundation | durian.blender.org" if slug == "sintel" else "(CC) Blender Foundation | mango.blender.org"
        if elephants:
            credit = "© 2006 Blender Foundation / Netherlands Media Art Institute / www.elephantsdream.org · CC BY 2.5. Субтитры — участники Wikimedia Commons, история правок в источнике."
        key = collection.work(slug,"film",title,"Blender Foundation",year,site,"Подлинная реплика из субтитров короткометражного фильма.",
                              credit=credit, license="CC BY-SA 4.0" if elephants else "CC BY 3.0",
                              licenseUrl="https://creativecommons.org/licenses/"+("by-sa/4.0/" if elephants else "by/3.0/"))
        translation = {} if elephants else subtitles(directory / (slug+"-ru.srt"))
        for timing, line in subtitles(directory / (slug+"-en.srt")).items():
            if line.startswith(("-", "—", "…", "...")) or " - " in line or " — " in line or not re.search(r"[.?!]$", line):
                continue
            ru = translation.get(timing, "")
            if not re.search(r"[а-яё]", ru, re.I) or " - " in ru or ru.startswith(("-", "—", "…", "...")):
                ru = ""
            collection.add(key, "", timing.split(",")[0][3:], line, ru)

def write(directory, check=False):
    collection = Collection()
    for n in [PRESIDENTS, COWBOYS, CAROLS, *BOOKS]:
        parser = Blocks()
        parser.feed((directory/f"{n}.html").read_text(encoding="utf-8-sig"))
        if n in BOOKS:
            books(collection, n, parser.rows)
        elif n == PRESIDENTS:
            speeches(collection, parser.rows)
        else:
            songs(collection, n, parser.rows)
    films(collection, directory)
    exported = []
    counts = Counter()
    for work in collection.works.values():
        sections = work.pop("sections")
        if not sections:
            continue
        work["sections"] = [[anchor, label, rows] for (anchor, label), rows in sections.items()]
        counts[work["kind"]] += sum(len(rows) for rows in sections.values())
        exported.append(work)
    if counts["speech"] < 2000 or counts["literature"] < 1500 or counts["film"] < 55 or counts["music"] < 150:
        raise ValueError(f"Unexpected extraction counts: {counts}")
    # One row per passage keeps diffs readable without repeating source metadata in every row.
    def encode(value):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    blocks = []
    for work in exported:
        sections = work.pop("sections")
        lines = []
        for anchor, label, rows in sections:
            lines.append("[" + encode(anchor) + "," + encode(label) + ",[\n" +
                         ",\n".join(encode(row) for row in rows) + "\n]]")
        blocks.append(encode(work)[:-1] + ',"sections":[\n' + ",\n".join(lines) + '\n]}')
    encoded = "[\n" + ",\n".join(blocks) + "\n]"
    target = ROOT / "data" / "passages.js"
    content = "// Generated by scripts/import_corpus.py\nexport default " + encoded + ";\n"
    if check:
        if content.encode("utf-8") != target.read_bytes():
            raise SystemExit("Source texts or extraction have changed. The checked-in data differs.")
    else:
        target.write_bytes(content.encode("utf-8"))
    print(f"{sum(counts.values())} passages, {len(exported)} works",dict(counts))

if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--source-dir", type=Path, help="Reuse downloaded HTML/SRT source files.")
    cli.add_argument("--check", action="store_true", help="Compare rebuilt output with the tracked library without writing.")
    args = cli.parse_args()
    with tempfile.TemporaryDirectory() as temporary:
        directory = args.source_dir or Path(temporary)
        directory.mkdir(parents=True, exist_ok=True)
        download(directory)
        write(directory, args.check)
