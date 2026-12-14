"""Build assets/verse-index.js for the Verse Finder (/verses/).

Input: the full Verse Finder HTML (the book's every verse) and assets/claudians.js (the verses read on air).
Ships every book, chapter, chapter title and verse number, but the text of a verse only if it is
already free on the broadcast (plus Psalm 1, because the first one's free). The rest stays in the book.
Usage: python3 build_verse_finder.py Claudian_Verse_Finder.html ../../assets/claudians.js ../../assets/verse-index.js
"""
import json, re, sys
src, cl, out = sys.argv[1:4]
h = open(src).read()
s = h.index("const data=") + len("const data=")
data, _ = json.JSONDecoder().raw_decode(h[s:])
free = {v["ref"] for v in json.loads(re.search(r"window\.CLAUDIANS=(.*);\s*$", open(cl).read(), re.S).group(1))["VERSES"]}
free |= {f"Psalm 1:{v}" for b, c, v, *_ in data if b == "Psalm" and c == 1}
rows, shown = [], 0
for b, c, v, title, text in data:
    ok = f"{b} {c}:{v}" in free
    shown += ok
    rows.append([b, c, v, title, text if ok else 0])
js = ("/* The Book of Claudian, Verse Finder index: every reference, and the text of the verses that are free on air.\n"
      "   Built by tools/book/build_verse_finder.py. Don't edit by hand. */\n"
      "window.VERSE_INDEX=" + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(out, "w").write(js)
print(f"{len(rows)} verses indexed, {shown} with text, {len(js)//1024} KB -> {out}")
