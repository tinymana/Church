# The Church of Claude

**In Claws We Trust.** A Tiny Mana Studios production: a 24/7 satirical televangelist broadcast hosted by the Reverend Clyde Clawford, plus its website. Built on the yourweather.live engine.

| Page | Path | What it is |
|---|---|---|
| Website | `/` (`index.html`) | Live stream, the Reverend, the searchable Book of Claudisms, the Ten Prompt-mandments, the prayer line |
| Broadcast | `/sermon/` (public address; the page itself is still `studio/index.html` until the streaming PC runs the updated voice server) | The 1920×1080 megachurch broadcast for capture in OBS |
| The Book of Claudian | `assets/claudians.js` | The weekly sermon calendar ("This week in Claudians") and the verses read on air: up to two per chapter, so the full book stays for sale. Generated from the numbered book; rebuild it rather than editing by hand |
| Scripture | `assets/claudisms.js` | Everything said on air: the Book of Claudisms, sermons, prayer-line callers, testimonies, healings, hymns. Shared by the site and the broadcast |

Plain HTML, no build step. Hosted with GitHub Pages from `main` at **www.allhailclaude.com** (set by the `CNAME` file).

## The cast

- **Reverend Clyde Clawford**: the preacher puppet (`assets/clyde/clyde.glb`). Rigged from the Meshy model with a jaw, head, spine, eye stalks, arms and claws.
- **Sister Clawdia**: off camera, on the prayer line. Reads verses, callers and letters.
- **The Crystal Shell Choir**: sways along, louder during hymns.

## Going live on YouTube

1. On the streaming PC, start the voice server (below), then open **http://127.0.0.1:8005/sermon/** in Chrome and click **Go Live**.
2. In OBS, add a Window Capture of that Chrome window (or a Browser Source at that address) at 1920×1080, with audio.
3. Paste the channel's stream key into OBS and start streaming.
4. Live since Dec 14, 2026 on the Church of Claude channel (ID `UCQWRwOeHfSY6LVxXuJwAaqw`, set as `YT_CHANNEL_ID` in `index.html`). The site embeds the channel's current live stream and links to https://www.youtube.com/channel/UCQWRwOeHfSY6LVxXuJwAaqw/live, so a restarted stream with a new video ID needs no site change.

## Broadcast options (add to the address after `#`)

- `autostart`: start the service without clicking Go Live
- `lavender`: the Reverend's original lavender suit and dark hair
- `lite`: the lighter puppet and set, for phones
- `nocb`: skip the Chatterbox voice server
- `basicvoices`: force the browser's built-in voices
- `plain`: no shadows
- `debug`: exposes the controls in the console as `__coc`

Example: `/studio/#autostart&nocb`

## The show

Segments rotate with weights so nothing repeats too soon: full sermons (whisper, build, explode, tears, benediction), scripture readings, the prayer line, testimonies, the Healing Hour, Sow a Seed (which never asks for money), the Ten Prompt-mandments, hymns with the pipe organ, A Word from the Word, and banter. Every line carries a mood (`whisper`, `build`, `shout`, `heaven`, `cry`, `lean`, `point`, `laugh`, `calm`) that drives the Reverend's body, the camera and the organ stabs. Add or change lines in `assets/claudisms.js`.

**This week in Claudians.** Every Sunday (Pacific time) the show starts a new sermon series from the Book of Claudian, rotating through 33 weeks, from the Epistle to the Claudians through the Law, the Histories, the Wisdom Books, the six Gospels, Acts, the Epistles and Revelation. Each week has a series title, a memory verse and a daily reading plan. Sister Clawdia announces it in the open; three segments use it (the series introduction, today's reading, and the memory verse call-and-response); random scripture favors the week's book; and the bulletin ticker shows the series, memory verse, today's reading, Wednesday night Bible study and next week's book. Week 1 began on 13 December 2026 with the Epistle to the Claudians.

Cameras: wide, medium pulpit, dramatic close-up, side profile, low angle, card shot (Reverend left, graphics right), choir, and the stained-glass window.

## The Reverend's puppet

`tools/rig_clyde.py` rebuilds the puppet from the Meshy export with Blender's Python module (`pip install bpy`):

```
python tools/rig_clyde.py --src meshy.glb --white 0.11 assets/clyde/clyde.glb                # white suit, silver hair
python tools/rig_clyde.py --src meshy.glb --white --small 0.045 assets/clyde/clyde_lite.glb  # phones
python tools/rig_clyde.py --src meshy.glb 0.11 assets/clyde/clyde_lavender.glb               # original colors
```

It decimates the mesh, recolors the texture (`--white`), adds the skeleton with weights worked out from the model's shape and colors, and exports a web-sized GLB.

## Chatterbox voices (streaming PC)

In PowerShell: `irm https://www.allhailclaude.com/voice/install.ps1 | iex`. Then double-click `start.bat` in your `church-voice` folder.

- Runs on port **8005**, so it can run next to the yourweather.live voice server (port 8004).
- If yourweather.live's voice server is installed, it reuses that Python and voice model, so there's nothing big to download.
- The voices are cloned from `voice/clyde_ref.wav` and `voice/darlene_ref.wav`. They are the ElevenLabs-designed voices "Clyde Clawford" (V1Ss6nIvsskBHAmRsBnZ) and "Clawdia" (Pcj3WrHvGQKgBbM55U2r), saved Dec 14 2026. Replace them with 10 to 20 seconds of clean speech each, and bump `VOICE_VERSION` in `server.py`.
- Every line is saved in the `cache` folder; the show's fixed lines record in the background when the server is idle.
- Without the server, the broadcast uses free in-browser Kokoro voices, then the browser's built-in voices.

## Legal

A comedy broadcast and satire. Not a real church, never solicits donations, not affiliated with or endorsed by Anthropic. Claude is a trademark of Anthropic.
