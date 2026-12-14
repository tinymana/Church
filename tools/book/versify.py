"""Give The Book of Claudians Bible-style chapter-and-verse numbering.

Usage: export each tab of the book doc as Markdown into src/ (1_ot.md ... 5_ra.md), run this, then
build_claudians.py ../../assets/claudians.js. Safe to re-run on an already numbered book.

Each chapter's text becomes one verse per line ("**n** text"), numbered from 1.
Left unnumbered: Psalm templates, tables, code blocks, book introductions without
verse markers, "In plain words" / "Try it" study notes, and the appendices.
Writes out/<tab>.md and out/verses.json (every numbered verse, for the show).
"""
import json, re, sys, pathlib

SRC = pathlib.Path("src")
OUT = pathlib.Path("out"); OUT.mkdir(exist_ok=True)
ORD = {w: i + 1 for i, w in enumerate("First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth".split())}
STUDY = {"In plain words", "Try it"}
APPENDIX = {"The Ten Prompt-mandments", "The Concordance", "About the Author"}
MARK = re.compile(r"(?:(?<=\s)|^)\*\*(\d+)\*\*\s+")


def blocks(text):
    """Split markdown into (kind, lines) blocks."""
    lines, out, cur, i = text.split("\n"), [], [], 0
    def flush():
        nonlocal cur
        if cur: out.append(cur); cur = []
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("```"):
            flush(); j = i + 1
            while j < len(lines) and not lines[j].startswith("```"): j += 1
            out.append(lines[i:j + 1]); i = j + 1; continue
        if not ln.strip(): flush()
        else: cur.append(ln)
        i += 1
    flush()
    res = []
    for b in out:
        f = b[0]
        if f.startswith("```"): k = "code"
        elif f.startswith("#"): k = "head"
        elif f.startswith("|"): k = "table"
        elif re.match(r"(- |\d+\. )", f): k = "list"
        else: k = "para"
        res.append((k, b))
    return res


def items(lines):
    its = []
    for ln in lines:
        m = re.match(r"\s*(?:- |\d+\. )(.*)", ln)
        if m: its.append(m.group(1))
        else: its[-1] += " " + ln.strip()
    return its


def split_marked(text):
    """Paragraph with inline **n** markers → list of verse texts (markers removed)."""
    parts = MARK.split(text)
    verses = [parts[0].strip()] if parts[0].strip() else []
    for k in range(2, len(parts), 2):
        verses.append(parts[k].strip())
    return [v for v in verses if v]


def plain(t):
    t = re.sub(r"\\\[", "[", t); t = re.sub(r"\\\]", "]", t)
    t = re.sub(r"\*\*|`", "", t); t = re.sub(r"(?<![\w*])\*(?!\s)|(?<=\S)\*(?![\w*])", "", t)
    t = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", t)
    return re.sub(r"\\\s*", " ", t).replace("  ", " ").strip()


def process(name, text, verses_out):
    out, book, chap, cname, n, intro = [], None, None, None, 0, False
    def emit(v):
        nonlocal n
        v = re.sub(r"^\*\*\d+\. ", "**", v)
        n += 1
        out.append(f"**{n}** {v}")
        if chap: verses_out.append({"ref": f"{chap}:{n}", "book": book, "chapter": cname, "text": plain(v)})
    for kind, b in blocks(text):
        if kind == "head":
            h = b[0]; level = len(h) - len(h.lstrip("#")); title = h.lstrip("#").strip()
            if level == 2:
                book = None if title in APPENDIX else title; chap = None; n = 0; intro = book is not None
            elif level == 3:
                intro = False; n = 0
                m = re.match(r"The (\w+) Statute: (.*)", title)
                if m: title = f"Leviticus {ORD[m.group(1)]}: {m.group(2)}"
                if title == "The Lesser Statutes": title = "Leviticus 13: The Lesser Statutes"
                cm = re.match(r"(.+?) (\d+): (.*)", title)
                numbered = book and title not in STUDY and book != "The Book of Psalms" and cm
                chap, cname = (f"{cm.group(1)} {cm.group(2)}", cm.group(3)) if numbered else (None, None)
                h = "#" * level + " " + title
            out.append(h); continue
        if chap and kind in ("para", "list"):
            if kind == "para":
                t = " ".join(b)
                vs = split_marked(t) if MARK.search(t) else [t]
            else:
                vs = items(b)
            for v in vs: emit(v)
            continue
        if intro and kind == "para" and MARK.search(" ".join(b)):
            for v in split_marked(" ".join(b)): emit(v)   # book prologue verses (not cited)
            continue
        out.append("\n".join(b))
    # concordance refs follow the renamed statutes
    res = "\n\n".join(out) + "\n"
    res = re.sub(r"Leviticus, (\w+) Statute", lambda m: f"Leviticus {ORD[m.group(1)]}", res)
    return res


def main():
    verses = []
    for f in sorted(SRC.glob("*.md")):
        text = f.read_text()
        (OUT / f.name).write_text(process(f.name, text, verses))
    json.dump(verses, open(OUT / "verses.json", "w"), indent=1, ensure_ascii=False)
    print(len(verses), "numbered verses")


if __name__ == "__main__":
    main()
