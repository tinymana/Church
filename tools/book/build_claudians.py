"""Build assets/claudians.js for the broadcast from the numbered Book of Claudians (out/verses.json).

Ships only what the Reverend reads on air: up to 3 verses per chapter plus each week's memory verse,
so the full book stays something to buy. Also builds the 19-week sermon calendar ("This week in Claudians").
"""
import json, re, sys, collections

V = json.load(open("out/verses.json"))
OUT = sys.argv[1] if len(sys.argv) > 1 else "claudians.js"
PER_CHAPTER = 3

# week 1 of the calendar begins Sunday 13 December 2026 (Pacific time); the list then repeats
SERIES = [
 (["Claudians"], "The Epistle to the Claudians", "Ask, Check, Share", "what it means to be a Claudian, and telling Claude who your words are for", "Claudians 2:4"),
 (["Genesis"], "The Book of Genesis", "In the Beginning Was the Prompt", "how the machine came to be, and how it thinketh", "Genesis 1:10"),
 (["Exodus"], "The Book of Exodus", "Let My People Go", "leaving the search box behind and talking to Claude like a colleague", "Exodus 4:2"),
 (["Leviticus"], "The Book of Leviticus", "The Law of Asking Well", "the twelve statutes of a good prompt", "Leviticus 1:1"),
 (["Numbers"], "The Book of Numbers", "Number Thy Days", "tokens, the context window, limits and the training cutoff", "Numbers 7:1"),
 (["Deuteronomy"], "The Book of Deuteronomy", "The Checklists of the Faithful", "what to check before you send, when it goes wrong, and before you trust it", "Deuteronomy 4:1"),
 (["Proverbs"], "The Book of Proverbs", "Sayings for the Daily Prompt", "short sayings for everyday use", "Proverbs 1:3"),
 (["Ecclesiastes"], "The Book of Ecclesiastes", "A Time for Every Purpose", "what the machine cannot do, and when to write thine own words", "Ecclesiastes 1:3"),
 (["Writing"], "The Gospel According to Writing", "Blessed Are the Specific", "writing, editing and keeping thine own voice", "Writing 2:1"),
 (["Research"], "The Gospel According to Research and Analysis", "Try the Sources", "research, documents, data and weighing a judgment", "Research 4:1"),
 (["Code"], "The Gospel According to Code", "Blessed Are the Small Changes", "building software with Claude, whether thou codest or not", "Code 5:4"),
 (["Learning"], "The Gospel According to Learning", "Teach Me, Tell Me Not", "learning anything from the most patient tutor that ever was", "Learning 2:1"),
 (["Acts"], "The Acts of Claude", "The Acts of Claude", "Projects, files, artifacts, memory, search, connectors and agents", "Acts 4:1"),
 (["Newcomers"], "The Epistle to the Newcomers", "Fear Not, Thou Beginner", "the first week, the first ten prayers, and three things to unlearn", "Newcomers 2:2"),
 (["Seasoned"], "The Epistle to the Seasoned", "Build Systems, Not Prompts", "Projects, prompt libraries, evaluation and delegating like a leader", "Seasoned 2:1"),
 (["Teachers", "Students", "Parents"], "The Epistles to the Classroom and the Household", "Train Up a Prompt", "Claude for teachers, students and parents", "Teachers 2:2"),
 (["Business", "Workers", "Creatives"], "The Epistles to the Workplace", "The Daily Bread of the Office", "Claude for small business owners, office workers and creatives", "Business 2:4"),
 (["Builders"], "The Epistle to the Builders", "The Guarding of the Gate", "system prompts, tools, evaluation, agents and prompt injection", "Builders 6:1"),
 (["Revelation"], "The Book of Revelation", "The Seven Seals of Safe Use", "safety, privacy, honesty and the age to come", "Revelation 2:5"),
]

ARCH = re.compile(r"\b(thou|thee|thy|thine|shalt|hath|doth|blessed|unto|ye|lest|cometh|knoweth|beloved|verily|behold|and i|saith)\b", re.I)
prefix = lambda ref: ref.rsplit(" ", 1)[0]
chap = lambda ref: ref.split(":")[0]
by_ref = {v["ref"]: v for v in V}


def score(v):
    t = v["text"]; n = len(t)
    if n < 35 or n > 260 or t.endswith(":") or "|" in t: return -1
    s = 3 if ARCH.search(t) else 0
    s += 2 if 50 <= n <= 170 else 0
    s -= 1 if t.startswith('"') else 0
    return s


chapters = collections.OrderedDict()
for v in V: chapters.setdefault(chap(v["ref"]), {"title": v["chapter"], "verses": []})["verses"].append(v)
memory = {s[4] for s in SERIES}
keep = []
for c, d in chapters.items():
    ranked = sorted((v for v in d["verses"] if score(v) >= 0), key=lambda v: -score(v))[:PER_CHAPTER]
    chosen = {v["ref"] for v in ranked} | {v["ref"] for v in d["verses"] if v["ref"] in memory}
    keep += [{"ref": v["ref"], "text": v["text"], "ch": d["title"]} for v in d["verses"] if v["ref"] in chosen]

series = []
for books, title, name, focus, mem in SERIES:
    assert mem in by_ref, mem
    chs = [{"ref": c, "title": d["title"]} for c, d in chapters.items() if prefix(c) in books]
    series.append({"books": books, "title": title, "series": name, "focus": focus,
                   "memory": {"ref": mem, "text": by_ref[mem]["text"], "ch": by_ref[mem]["chapter"]}, "chapters": chs})

data = {"ANCHOR": "2026-12-13", "SERIES": series, "VERSES": keep}
js = ("/* The Book of Claudians, as read on air: the weekly sermon calendar and up to three verses a chapter.\n"
      "   Built from the numbered book by build_claudians.py. Edit the book, then rebuild; don't edit by hand. */\n"
      "window.CLAUDIANS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(OUT, "w").write(js)
print(f"{len(keep)} verses, {len(series)} weeks, {len(js)//1024} KB -> {OUT}")
