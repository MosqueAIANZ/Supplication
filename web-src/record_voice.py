"""Records every spoken line that is not Quran into web/voice/, with the free Piper Arabic voice.

pip install piper-tts, get ar_JO-kareem-medium.onnx, then: python3 record_voice.py VOICE.onnx
Every line of the family dua is also written once more as it is heard after a fard: the Imam, and
then the whole mosque answering Ameen together, in one file so that no Ameen can come late.
Needs web/data.json from web_data.py. Writes web/voice.json, {line: [file, seconds]}
and {"ameen:" + line: [file, seconds, seconds until the Ameen]}.
"""
import hashlib
import json
import subprocess
import sys
import wave
from pathlib import Path

from piper_tts import PiperVoice, SynthesisConfig

web = Path(__file__).resolve().parent.parent / "web"
data = json.loads((web / "data.json").read_text(encoding="utf-8"))
quran = {verse for surah in json.loads((web / "quran.json").read_text(encoding="utf-8"))["verses"] for verse in surah}
lines = [data[k] for k in ("takbir", "thana", "ruku", "sujud", "between", "tashahhud", "salawat", "closing", "salam", "qunut", "praise", "ameen", "answer")]
lines += [" ".join(data["rising"]), *data["iqamah"], *data["asma"], *data["adhkar"], *data["morning"], *data["evening"], *(line for _, dua in data["familyDua"] for line in dua)]


def seconds_of(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                                capture_output=True, text=True, check=True).stdout)


voice = PiperVoice.load(sys.argv[1])
folder = web / "voice"
folder.mkdir(exist_ok=True)
done = json.loads((web / "voice.json").read_text(encoding="utf-8")) if (web / "voice.json").exists() else {}
index = {}
for line in dict.fromkeys(lines):
    if line in quran:
        continue
    name = hashlib.sha1(line.encode()).hexdigest()[:10] + ".mp3"
    if line in done and (folder / name).exists():   # recorded before: keep it
        index[line] = done[line]
        continue
    spoken = ". ".join([line] * 3) if line in (data["ruku"], data["sujud"]) else line
    with wave.open("/tmp/line.wav", "wb") as out:
        voice.synthesize_wav(spoken + ".", out, syn_config=SynthesisConfig(length_scale=1.22))
    # a light room echo, even loudness and no silence at the ends
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "/tmp/line.wav", "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                    "apad=pad_dur=0.5,aecho=0.85:0.75:55|110|190:0.22|0.14|0.08,loudnorm=I=-15:TP=-1.5,aresample=44100",
                    "-ac", "1", "-b:a", "64k", str(folder / name)], check=True)
    index[line] = [name, round(seconds_of(folder / name), 2)]


def everyone():
    """Ameen from 24 men at once, each at his own pitch and moment, but close enough together that the word stays clear."""
    inputs, chains = [], []
    for man in range(24):
        with wave.open(f"/tmp/ameen{man}.wav", "wb") as out:   # drawn out, and with no random timing between the syllables
            voice.synthesize_wav("آمِيِين.", out, syn_config=SynthesisConfig(length_scale=1.7, noise_w_scale=0.0))
        inputs += ["-i", f"/tmp/ameen{man}.wav"]
        pitch = 1 if man % 12 == 0 else .84 + (man * 11 % 24) / 24 * .28   # two men are heard a little more clearly
        tempo = (1 + ((man * 7 % 24) / 24 - .5) * .06) / pitch
        chains.append(f"[{man}]silenceremove=start_periods=1:start_threshold=-45dB,aresample=44100,asetrate={round(44100 * pitch)},aresample=44100,"
                      f"atempo={tempo:.3f},adelay={(man * 5 % 24) * 40 / 24:.0f},volume={2.4 if man % 12 == 0 else 1 - (man % 4) * .15:.2f}[m{man}]")
    mix = "".join(f"[m{man}]" for man in range(24)) + "amix=inputs=24:normalize=0,volume=0.12,apad=pad_dur=0.6,"
    mix += "aecho=0.85:0.75:70|150:0.16|0.09,loudnorm=I=-15:TP=-1.5,aresample=44100"
    subprocess.run(["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", ";".join(chains) + ";" + mix, "-ac", "1", "/tmp/everyone.wav"], check=True)


IMAM = .93   # his tone on the page, TONE[0] in app.js
everyone()
for line in dict.fromkeys(line for _, dua in data["familyDua"] for line in dua if line not in data["praiseOnly"]):
    key, name = "ameen:" + line, hashlib.sha1(("ameen:" + line).encode()).hexdigest()[:10] + ".mp3"
    if key in done and (folder / name).exists():
        index[key] = done[key]
        continue
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(folder / index[line][0]), "-i", "/tmp/everyone.wav", "-filter_complex",
                    f"[0]aresample=44100,asetrate={round(44100 * IMAM)},aresample=44100[a];[1]aresample=44100[b];[a][b]concat=n=2:v=0:a=1",
                    "-ac", "1", "-b:a", "64k", str(folder / name)], check=True)
    index[key] = [name, round(seconds_of(folder / name), 2), round(index[line][1] / IMAM, 2)]
if "everyone" in done:                                     # the Ameen after al-Fatiha
    index["everyone"] = done["everyone"]
else:
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "/tmp/everyone.wav", "-ac", "1", "-b:a", "64k", str(folder / "everyone.mp3")], check=True)
    index["everyone"] = ["everyone.mp3", round(seconds_of(folder / "everyone.mp3"), 2)]
for old in folder.glob("*.mp3"):
    if old.name not in {name for name, *_ in index.values()}:
        old.unlink()
(web / "voice.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
print(len(index), "lines", round(sum(v[1] for v in index.values())), "seconds")
