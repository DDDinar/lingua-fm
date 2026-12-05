"""Rebuild vocabulary-data.js from the two locally downloaded sources in data/VOCABULARY.md."""
import argparse
import json
import re
import sqlite3
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTS = {"Noun": "Существительные", "Verb": "Глаголы", "Adjective": "Прилагательные",
         "Adverb": "Наречия", "Preposition": "Предлоги", "Conjunction": "Союзы",
         "Pronoun": "Местоимения", "Numeral": "Числительные", "Interjection": "Междометия"}
SKIP = re.compile(r"\b(vulgar|offensive|slur|sexual|genital|pornographic|obscene|racial epithet|misspelling|obsolete|archaic|alternative spelling|used other than as an idiom)\b", re.I)


def translations(raw):
    cleaned = re.sub(r"\[\[(?:[^\]|]+\|)?([^\]]+)\]\]", r"\1", raw)
    variants = []
    for value in cleaned.split(" | "):
        value = unicodedata.normalize("NFC", value.strip())
        if re.fullmatch(r"[А-Яа-яЁё\u0301]+(?:[ -][А-Яа-яЁё\u0301]+){0,5}", value):
            if value.replace("\u0301", "") not in [s.replace("\u0301", "") for s in variants]:
                variants.append(value)
    return ", ".join(variants[:2])


def build(db, frequency):
    ranks = {w: i for i, w in enumerate(frequency.read_text().splitlines())}
    entry = {}
    additional = {}
    sql = """SELECT lexentry, written_rep, sense, trans_list FROM translation
             WHERE is_good=1 AND score>=30 AND sense IS NOT NULL AND length(sense) BETWEEN 3 AND 150
             ORDER BY score DESC, importance DESC, written_rep, lexentry, sense, trans_list"""
    with sqlite3.connect(f"file:{db}?mode=ro", uri=True) as conn:
        for lex, word, sense, raw in conn.execute(sql):
            if word in entry or word in additional or not re.fullmatch(r"[a-z]+(?:[ -][a-z]+){0,3}", word):
                continue
            words = re.split(r"[- ]", word)
            if SKIP.search(sense) or re.search(r"[{}<>\[\]]", sense):
                continue
            pos = lex.split("__")[1]
            if len(words) == 1 and (pos not in PARTS or len(word) < 3):
                continue
            ru = translations(raw)
            if not ru:
                continue
            theme = PARTS.get(pos, "Выражения") if len(words) == 1 else "Выражения"
            # Keep the existing frequency-ordered deck first. Additional headwords
            # follow in WikDict confidence order, with the same sense checks.
            target = entry if all(w in ranks for w in words) else additional
            target[word] = (word, ru, sense, theme)
    # Present the everyday sense first for polysemous high-frequency entries.
    for row in [
        ("are", "есть, являетесь", "present form of be with you, we and they", "Глаголы"),
        ("this", "это, этот", "points to something near the speaker", "Местоимения"),
        ("you", "ты, вы", "the person or people being addressed", "Местоимения"),
        ("all", "все, всё", "the whole number or amount", "Местоимения"),
        ("will", "буду, будет", "marks a future prediction", "Глаголы"),
        ("home", "дом, жилище", "the place where someone lives", "Существительные"),
        ("page", "страница", "one side of a sheet in a book", "Существительные"),
        ("free", "бесплатный", "costing no money", "Прилагательные"),
        ("one", "один", "the number before two", "Числительные"),
        ("time", "время", "what clocks measure", "Существительные"),
        ("any", "какой-либо, любой", "one or more without specifying which", "Местоимения"),
        ("world", "мир", "the earth and life on it", "Существительные"),
        ("watch", "наручные часы", "a small timepiece worn on the wrist", "Существительные"),
        ("water", "вода", "the liquid that people drink", "Существительные"),
    ]:
        entry[row[0]] = row
    singles = sorted((x for x in entry.values() if x[3] != "Выражения"), key=lambda x: ranks.get(x[0], 99999))
    phrases = sorted((x for x in entry.values() if x[3] == "Выражения"),
                     key=lambda x: (max(ranks[w] for w in re.split(r"[- ]", x[0])), x[0]))
    rows = []
    for start in range(0, len(singles), 9):
        rows.extend(singles[start:start + 9])
        n = start // 9
        if n < len(phrases):
            rows.append(phrases[n])
    rows.extend(phrases[(len(singles) + 8) // 9:])
    rows.extend(additional.values())
    result = "export const entries = [\n" + "".join("  " + json.dumps(row, ensure_ascii=False) + ",\n" for row in rows) + "];\n"
    (ROOT / "data/vocabulary-data.js").write_text(result)
    print(f"{len(rows)} dictionary entries, including {sum(row[3] == 'Выражения' for row in rows)} expressions")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("database", type=Path)
    parser.add_argument("frequency", type=Path)
    args = parser.parse_args()
    build(args.database, args.frequency)
