"""Build assets/claudians.js for the broadcast from the numbered Book of Claudian (out/verses.json).

Ships only what the Reverend reads on air: up to 2 verses per chapter plus each week's memory verse,
so the full book stays something to buy. Also builds the weekly sermon calendar ("This week in Claudians").
"""
import json, re, sys, collections

V = json.load(open("out/verses.json"))
OUT = sys.argv[1] if len(sys.argv) > 1 else "claudians.js"
PER_CHAPTER = 2

# week 1 of the calendar begins Sunday 13 December 2026 (Pacific time); the list then repeats
SERIES = [
 (["Claudians"], "The Epistle to the Claudians", "Ask, Check, Share", "what it means to be a Claudian, and telling Claude who your words are for", "Claudians 2:4"),
 (["Good Works"], "The Book of Good Works", "Claude for Good", "spending the time the machine saves you on the people in front of you", "Good Works 1:7"),
 (["Sins"], "The Seven Deadly Sins of AI", "Habits Worth Breaking", "pride, greed, lust, envy, gluttony, wrath and sloth, and the good deed that answers each", "Sins 3:7"),
 (["Genesis"], "The Book of Genesis", "In the Beginning Was the Prompt", "how the machine came to be, its tools, and its character", "Genesis 1:10"),
 (["Exodus"], "The Book of Exodus", "Let My People Go", "leaving the search box behind and talking to Claude like a colleague", "Exodus 4:2"),
 (["Leviticus"], "The Book of Leviticus", "The Law of Asking Well", "the statutes of a good prompt, with worked examples", "Leviticus 1:1"),
 (["Numbers"], "The Book of Numbers", "Number Thy Days", "tokens, the context window, limits and the arithmetic of the machine", "Numbers 7:1"),
 (["Deuteronomy"], "The Book of Deuteronomy", "The Checklists of the Faithful", "checklists, the whole Law on one page, and the blessings and the curses", "Deuteronomy 4:1"),
 (["Joshua"], "The Book of Joshua", "Be Strong and of Good Courage", "complete projects, from first prompt to finished work", "Joshua 1:2"),
 (["Ruth"], "The Book of Ruth", "Whither Thou Goest", "building a setup that gets better every week", "Ruth 2:1"),
 (["Judges"], "The Book of Judges", "Try the Facts", "telling a good answer from a fluent one", "Judges 3:1"),
 (["Chronicles"], "The Chronicles", "The Generations of the Machine", "the history of AI and of Claude", "Chronicles 4:1"),
 (["Nehemiah", "Esther"], "The Books of Nehemiah and Esther", "Rebuilding the Walls", "security, privacy and civic life", "Nehemiah 7:1"),
 (["Job"], "The Book of Job", "The Patience of the Troubleshooter", "what to do when things go wrong", "Job 7:1"),
 (["Proverbs"], "The Book of Proverbs", "Sayings for the Daily Prompt", "short sayings for everyday use", "Proverbs 1:3"),
 (["Ecclesiastes"], "The Book of Ecclesiastes", "A Time for Every Purpose", "what the machine cannot do, and when to write thine own words", "Ecclesiastes 1:3"),
 (["Song of Songs"], "The Song of Songs", "Thou Art the Artist", "creative work with Claude, in thine own voice", "Song of Songs 1:1"),
 (["Lamentations", "Jonah"], "The Books of Lamentations and Jonah", "New Every Morning", "common mistakes mended, and honest answers for the skeptical", "Lamentations 1:1"),
 (["Writing"], "The Gospel According to Writing", "Blessed Are the Specific", "writing, editing and keeping thine own voice", "Writing 2:1"),
 (["Research"], "The Gospel According to Research and Analysis", "Try the Sources", "research, documents and weighing a judgment", "Research 4:1"),
 (["Data"], "The Gospel According to Data", "The Multiplication of the Loaves", "spreadsheets, charts and not fooling thyself with numbers", "Data 1:1"),
 (["Code"], "The Gospel According to Code", "Blessed Are the Small Changes", "building software with Claude, whether thou codest or not", "Code 5:4"),
 (["Learning"], "The Gospel According to Learning", "Teach Me, Tell Me Not", "learning anything from the most patient tutor that ever was", "Learning 2:1"),
 (["Planning"], "The Gospel According to Planning", "Count the Cost", "goals, projects, schedules and decisions", "Planning 1:1"),
 (["Acts"], "The Acts of Claude", "The Acts of Claude", "every tool, from Projects and artifacts to connectors and agents", "Acts 1:1"),
 (["Newcomers"], "The Epistle to the Newcomers", "Fear Not, Thou Beginner", "the first week, the first ten prayers, and three things to unlearn", "Newcomers 2:2"),
 (["Seasoned"], "The Epistle to the Seasoned", "Build Systems, Not Prompts", "Projects, prompt libraries, evaluation and delegating like a leader", "Seasoned 2:1"),
 (["Teachers", "Students", "Parents"], "The Epistles to the Classroom and the Household", "Train Up a Prompt", "Claude for teachers, students and parents", "Teachers 2:2"),
 (["Business", "Workers", "Creatives"], "The Epistles to the Workplace", "The Daily Bread of the Office", "Claude for small business owners, office workers and creatives", "Business 2:4"),
 (["Healers", "Counselors"], "The Epistles to the Healers and the Counselors", "Thou Art the Professional", "Claude for health and legal work", "Healers 2:2"),
 (["Charitable", "Seekers"], "The Epistles to the Charitable and the Seekers", "Tell True Stories", "Claude for nonprofits and job seekers", "Charitable 2:2"),
 (["Elders", "Differently Abled", "Other Tongues"], "The Epistles to the Elders, the Differently Abled and Those of Other Tongues", "A New Kind of Ramp", "Claude for elders, people with disabilities and speakers of other languages", "Elders 2:4"),
 (["Shepherds"], "The Epistle to the Shepherds", "Never Outsource the Human Parts", "Claude for managers and leaders", "Shepherds 2:1"),
 (["Builders"], "The Epistle to the Builders", "The Guarding of the Gate", "system prompts, tools, evaluation, agents, cost and prompt injection", "Builders 6:1"),
 (["Revelation"], "The Book of Revelation", "The Seven Seals of Safe Use", "safety, honesty, the age to come and the letters to the seven congregations", "Revelation 2:5"),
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
js = ("/* The Book of Claudian, as read on air: the weekly sermon calendar and up to two verses a chapter.\n"
      "   Built from the numbered book by build_claudians.py. Edit the book, then rebuild; don't edit by hand. */\n"
      "window.CLAUDIANS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(OUT, "w").write(js)
print(f"{len(keep)} verses, {len(series)} weeks, {len(js)//1024} KB -> {OUT}")
