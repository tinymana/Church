"""The Church of Claude voice server: Chatterbox Turbo on the streaming PC, for the Reverend Clyde Clawford and Sister Clawdia.

- Open http://127.0.0.1:8005/sermon/ (in OBS or Chrome on this PC) and the broadcast uses these voices.
- Runs on port 8005, so it can sit next to the yourweather.live voice server (port 8004) on the same PC.
- Every line it makes is saved in cache/, so repeated jokes and banter play instantly.
- The studio sends its fixed lines to /warm; they are recorded in the background whenever the server is idle.
- If this server is off, the studio falls back to its built-in voices.
"""
import os, io, time, threading, hashlib, json, mimetypes, collections, urllib.request
os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")
import torch, soundfile as sf
from fastapi import FastAPI, Request
from fastapi.responses import Response, JSONResponse, RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import perth
if getattr(perth, "PerthImplicitWatermarker", None) is None:  # its helper needs pkg_resources; fall back so the server still runs
    perth.PerthImplicitWatermarker = perth.DummyWatermarker
from chatterbox.tts_turbo import ChatterboxTurboTTS

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.environ.get("COC_SITE", "https://www.allhailclaude.com")
# NVIDIA graphics card (Windows/Linux PC) when there is one; on a Mac the processor benchmarked ~4x faster than its graphics chip.
DEVICE = os.environ.get("COC_DEVICE") or ("cuda" if torch.cuda.is_available() else "cpu")
torch.set_num_threads(os.cpu_count() or 8)
CLIPS = os.path.join(HERE, "clips"); os.makedirs(CLIPS, exist_ok=True)
CACHE = os.path.join(HERE, "cache"); os.makedirs(CACHE, exist_ok=True)
VOICE_VERSION = "v2"  # bump when the reference voices change, so old recordings aren't reused
SERVER_VERSION = "2026-12-18 2"  # shown at /health, so you can tell which server the PC is running
VOICE_VERSIONS = {"D": "v3"}  # per-voice override: Clawdia's sample was redone (Dec 14), Clyde keeps his recordings

print(f"Loading Chatterbox Turbo on {DEVICE} (first run downloads the model)...", flush=True)
model = ChatterboxTurboTTS.from_pretrained(device=DEVICE)

# replace these two clips (10 to 20 seconds of clean speech each) to change the voices, then bump VOICE_VERSION
VOICES = {"C": "clyde_ref.wav", "D": "darlene_ref.wav"}
CONDS = {}
for who, f in VOICES.items():
    model.prepare_conditionals(os.path.join(HERE, f))
    CONDS[who] = model.conds
lock = threading.Lock()
last_live = [0.0]          # time of the last live (/tts) request, so warm-up stays out of the way
warm_q = collections.deque()
warm_seen = set()
disk_full = [False]
stats = {"made": 0, "hits": 0, "warmed": 0, "gen_s": 0.0, "audio_s": 0.0}

def key(who, text):
    return hashlib.sha1(f"{VOICE_VERSIONS.get(who, VOICE_VERSION)}|{who}|{text}".encode()).hexdigest()

def cache_path(who, text):
    return os.path.join(CACHE, key(who, text) + ".wav")

settled = set()
def sounds_right(text, secs):
    """Now and then a take rambles on, or stops short. Either one is far too long or too short for its words."""
    n = len(text)
    return n * .028 < secs < 2.2 + n * .15

def load_saved(who, text):
    """A saved line's WAV bytes, or None. Skips files that are damaged or came out wrong (they get made again)."""
    p = cache_path(who, text)
    try:
        with open(p, "rb") as f: data = f.read()
    except OSError: return None
    if len(data) > 1000 and data[:4] == b"RIFF" and any(data[44:]) and (os.path.basename(p) in settled or sounds_right(text, (len(data) - 44) / 2 / model.sr)): return data
    return None

def synth(text, who="A"):
    with lock:
        model.conds = CONDS.get(who, CONDS["C"])
        t0 = time.time()
        wav = model.generate(text)
        return wav.squeeze(0).numpy(), time.time() - t0

def make(text, who):
    """Return WAV bytes for a line, from the cache or freshly made (and then cached)."""
    p = cache_path(who, text)
    saved = load_saved(who, text)
    if saved:
        stats["hits"] += 1
        return saved, True, 0.0
    gen, best = 0.0, None
    for _ in range(3):
        audio, g = synth(text, who); gen += g; secs = len(audio) / model.sr
        if sounds_right(text, secs): break
        print(f"{who}: that take was {secs:.1f}s, so here's another  | {text[:70]}", flush=True); fit = abs(secs - len(text) / 14)
        if best is None or fit < best[0]: best = (fit, audio)
    else: audio = best[1]; settled.add(os.path.basename(p))
    buf = io.BytesIO()
    sf.write(buf, audio, model.sr, format="WAV", subtype="PCM_16")
    data = buf.getvalue()
    if not disk_full[0]:
        try:
            with open(p + ".tmp", "wb") as f:
                f.write(data)
            os.replace(p + ".tmp", p)
        except OSError as e:  # e.g. the drive is full: keep talking, just stop saving
            disk_full[0] = True
            try: os.remove(p + ".tmp")
            except OSError: pass
            print("WARNING: can't save lines to disk (" + str(e) + "). Still talking, but not saving. Free up disk space.", flush=True)
    secs = len(audio) / model.sr
    stats["made"] += 1; stats["gen_s"] += gen; stats["audio_s"] += secs
    print(f"{who}: {secs:.1f}s of audio in {gen:.1f}s  | {text[:70]}", flush=True)
    return data, False, gen

HOLD = os.environ.get("TPN_HOLD", "")
def held():
    """The TPN Control Center keeps this file fresh while the stream needs the graphics card. Until it stops, only lines that are being said now are made."""
    try: return bool(HOLD) and time.time() - os.path.getmtime(HOLD) < 30
    except OSError: return False

def warm_worker():
    while True:
        if not warm_q or disk_full[0] or time.time() - last_live[0] < 3 or held():
            time.sleep(0.5); continue
        who, text = warm_q.popleft()
        if os.path.exists(cache_path(who, text)):
            continue
        try:
            make(text, who); stats["warmed"] += 1
        except Exception as e:
            print("warm-up skipped a line:", e, flush=True)

synth("Ready.", "C")  # warm up the model
threading.Thread(target=warm_worker, daemon=True).start()

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"],
                   expose_headers=["X-Gen-Seconds", "X-Cache"])

@app.middleware("http")
async def local_network(request: Request, call_next):
    resp = await call_next(request)
    resp.headers["Access-Control-Allow-Private-Network"] = "true"
    return resp

@app.get("/health")
def health():
    return {"ok": True, "server_version": SERVER_VERSION, "engine": "chatterbox-turbo", "device": DEVICE, "voices": list(VOICES),
            "voice_versions": {w: VOICE_VERSIONS.get(w, VOICE_VERSION) for w in VOICES}}

@app.get("/stats")
def get_stats():
    rt = stats["gen_s"] / stats["audio_s"] if stats["audio_s"] else None
    return {**stats, "warm_queue": len(warm_q), "cached_lines": len(os.listdir(CACHE)),
            "seconds_per_audio_second": round(rt, 2) if rt else None, "device": DEVICE}

@app.post("/device")
async def set_device(request: Request):
    """Move the model between the processor (cpu) and the graphics chip (mps) to compare speed."""
    global DEVICE
    dev = (await request.json()).get("device", "cpu")
    with lock:
        for m in (model.t3, model.s3gen, model.ve):
            m.to(dev)
        model.device = dev
        for k in list(CONDS):
            CONDS[k] = CONDS[k].to(dev)
        DEVICE = dev
    print(f"Switched to {dev}", flush=True)
    return {"ok": True, "device": DEVICE}

@app.post("/tts")
def tts(body: dict):
    text = (body.get("text") or "").strip()[:600]
    who = body.get("who", "C")
    if not text:
        return JSONResponse({"error": "no text"}, status_code=400)
    last_live[0] = time.time()
    data, hit, gen = make(text, who)
    last_live[0] = time.time()
    if body.get("save"):
        with open(os.path.join(CLIPS, f"{body.get('name') or int(time.time())}.wav"), "wb") as f:
            f.write(data)
    return Response(data, media_type="audio/wav", headers={"X-Cache": "hit" if hit else "miss", "X-Gen-Seconds": f"{gen:.2f}"})

@app.post("/warm")
def warm(body: dict):
    """Queue fixed lines to record in the background: {"items": [{"who": "A", "text": "..."}, ...]} in priority order."""
    added = 0
    for it in body.get("items", [])[:20000]:
        who, text = it.get("who", "C"), (it.get("text") or "").strip()[:600]
        k = (who, text)
        if not text or k in warm_seen or os.path.exists(cache_path(who, text)):
            continue
        warm_seen.add(k); warm_q.append(k); added += 1
    return {"queued": added, "warm_queue": len(warm_q)}

# ---- serve the studio from this PC (same address as the voices, so browsers and OBS allow it) ----
_files = {}
def fetch_site(path):
    url = SITE + "/" + path
    fresh = path.split("/")[0] in ("studio", "sermon") and "/assets" not in path
    hit = _files.get(path)
    if hit and (not fresh or time.time() - hit[2] < 30):
        return hit[0], hit[1]
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "coc-voice"}), timeout=300) as r:
            body, ctype = r.read(), r.headers.get("Content-Type") or mimetypes.guess_type(path)[0] or "application/octet-stream"
        _files[path] = (body, ctype, time.time())
        return body, ctype
    except Exception:
        if hit:
            return hit[0], hit[1]
        raise

@app.get("/")
def root():
    return RedirectResponse("/sermon/")

@app.get("/{path:path}")
def site(path: str, request: Request):
    if not path.split("/")[0] in ("studio", "sermon", "assets", "voice") and path not in ("favicon.ico",):
        return JSONResponse({"error": "not found"}, status_code=404)
    q = request.url.query
    try:
        body, ctype = fetch_site(path + ("?" + q if q else ""))
    except Exception as e:
        return JSONResponse({"error": f"could not load {path}: {e}"}, status_code=502)
    return Response(body, media_type=ctype, headers={"Cache-Control": "no-cache"})

if __name__ == "__main__":
    print(f"Church of Claude voice server ready at http://127.0.0.1:8005  (running on {DEVICE})", flush=True)
    print("Broadcast with these voices: http://127.0.0.1:8005/sermon/", flush=True)
    uvicorn.run(app, host=os.environ.get("COC_HOST", "127.0.0.1"), port=8005, log_level="warning")
