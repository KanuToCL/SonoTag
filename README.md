# SonoTag

![SonoTag — live FLAM detection on a video clip; spectrogram, ranked label confidence panel, cumulative statistics with per-label time series, PDF/CDF distributions, and a FLAM detection band](docs/screenshots/sonotag-ui.png)

> 🪦 **Public demo retired** — `sonotag.app` was pulled when the ongoing hosting cost outweighed the demo value. This repo + screenshot preserve the architecture and UI; you can still run it locally with the steps below.

SonoTag lets you describe a sound in words and see when it occurs in a live
microphone signal or a media clip. It listens to your microphone (or to the audio
of a YouTube, Vimeo or SoundCloud link), draws a live spectrogram, and scores the
audio against free-text prompts such as
"dog barking" or "glass breaking" using [OpenFLAM](https://github.com/adobe-research/openflam),
a frame-wise language–audio model. A React + Vite frontend talks to a FastAPI
backend that runs the model on CPU or CUDA.

---

## 🔗 Related Projects

| Project | Description |
|---------|-------------|
| [GeoNoise](https://geonoise.app) | Environmental noise modeling with ISO 9613-2 propagation |
| [Cellcraft](https://cellcraft.dev) | Browser-based ecosystem simulation with genetics and population dynamics |

---

## Features

- Microphone selection, live level meter and real-time spectrogram with an adjustable frequency range.
- Zero-shot detection with your own prompts: ranked label scores, a scrolling detection heatmap, and cumulative statistics (time series, PDF/CDF, histogram).
- Analysis of audio from YouTube, Vimeo and SoundCloud links (downloaded locally with `yt-dlp`), synced to a floating video player.
- System snapshot (CPU, GPU, memory) and an inference-buffer recommendation.

## Requirements

- **Python 3.10–3.12** (3.11 recommended). 3.13 is not supported by the pinned PyTorch/OpenFLAM stack.
- **Node.js 18+** with npm.
- **Disk:** about 2 GB for the Python environment on Windows/macOS (CPU PyTorch; Linux's default PyTorch wheels include CUDA and are much larger) plus 1.3 GB for the model weights.
- **Internet on first run:** the weights (OpenFLAM checkpoint + RoBERTa text encoder) are downloaded from Hugging Face once.
- **FFmpeg** (optional, recommended for YouTube/Vimeo/SoundCloud analysis).

## Quick start

The install scripts create `backend/.venv`, install pinned Python and npm
dependencies, and offer to download the weights. The run scripts start the
backend on port 8000 and the UI on port 5173, then open the browser.

**Windows**

```bat
install.bat
run.bat
```

**macOS** (Linux should work the same way; not tested)

```bash
./install.command
./run.command
```

> The run scripts free ports 8000 and 5173 first by stopping whatever is
> listening on them. Use the manual steps below if that is a problem.

## Manual setup (any OS)

From the repository root:

```bash
python3.11 -m venv backend/.venv              # Windows: py -3.11 -m venv backend\.venv
source backend/.venv/bin/activate              # Windows: backend\.venv\Scripts\activate
pip install -r backend/requirements.txt -c backend/constraints.txt
pip install -e openflam -c backend/constraints.txt
python backend/scripts/download_weights.py   # optional: otherwise the first start downloads them

cd backend
uvicorn app.main:app --port 8000
```

In a second terminal:

```bash
cd frontend
npm ci
npm run dev
```

Open <http://localhost:5173>, pick a microphone, and press start.

## Expected output

Backend log once the model is ready:

```text
INFO:app.services.flam:Loading FLAM model on device: cpu
INFO:app.services.flam:Using model folder: .../openflam_ckpt (first run downloads ~1.3 GB of weights here)
INFO:app.services.flam:FLAM model loaded. Text embeddings cached for 10 prompts.
INFO:     Application startup complete.
```

Check it from another terminal:

```bash
curl http://localhost:8000/model-status
# {"loaded":true,"device":"cpu","prompts_cached":true,"prompt_count":10,"error":null}

curl -F audio=@openflam/test/test_data/test_example.wav \
     --form-string "prompts=breaking bones; tennis ball; female speaker" \
     http://localhost:8000/classify-local
# {"frame_scores":{"breaking bones":[...],...},"num_frames":32,"duration_s":10.0,...}
```

On the bundled 10 s clip, the frame scores should match OpenFLAM's reference plot
(`openflam/assets/sed_heatmap.png`): "breaking bones" near 1 for most of the clip,
"tennis ball" near 0 until about 7 s and near 0.9 from 7 to 9 s, "female speaker"
near 0 throughout. (Use `--form-string` for prompts: curl's `-F` treats `;` specially.)

If the model could not load, `/model-status` returns `"loaded": false` with the
reason in `"error"` (for example, OpenFLAM not installed or no network for the
first download), and the UI footer shows **FLAM unavailable**.

## Configuration

All settings are environment variables; none are required.

| Variable | Default | Purpose |
|----------|---------|---------|
| `FLAM_MODEL_PATH` | `openflam_ckpt/` in the repo if it exists, else `~/.cache/openflam` | Folder for the model weights (Hugging Face cache layout). |
| `ALLOWED_ORIGINS` | `*` | Comma-separated CORS origins for the backend. |
| `VITE_API_BASE_URL` | empty (same origin; Vite proxies API calls to `localhost:8000`) | Backend URL for the frontend, e.g. when the API runs elsewhere. Put it in `frontend/.env.local`. |

## Tests

```bash
cd backend
pip install -r requirements-dev.txt -c constraints.txt
pytest
```

The backend tests run without the model weights. For the frontend, `npm run build`
must succeed.

## Troubleshooting

- **First start takes minutes:** the backend downloads the weights before it starts serving. Run `python backend/scripts/download_weights.py` ahead of time to avoid this.
- **YouTube/Vimeo/SoundCloud downloads fail:** these sites change often. Update the downloader with `pip install -U yt-dlp` inside `backend/.venv`.
- **Apple Silicon:** FLAM runs on CPU (MPS is not supported by the model).

## Project layout

- `frontend/` — Vite + React + TypeScript UI.
- `backend/` — FastAPI service: model loading, classification, media download and streaming.
- `openflam/` — vendored copy of [OpenFLAM](https://github.com/adobe-research/openflam) (see its own LICENSE).
- `docs/` — design notes, FLAM integration details, deployment guide (`docs/deployment.md`).
- `Dockerfile`, `railway.json`, `nixpacks.toml` — container/hosted deployment.

## License and credits

- SonoTag's own code is licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE): free for any noncommercial use (personal projects, research, teaching, and use by charities, schools and public bodies). Commercial use is not covered.
- `openflam/` and the FLAM model weights are © Adobe Inc. under the **Adobe Research License**, which allows use and redistribution for **noncommercial research purposes only**. Any use of SonoTag together with OpenFLAM is bound by those terms.
- FLAM: Wu et al., *FLAM: Frame-Wise Language-Audio Modeling*, ICML 2025 ([arXiv:2505.05335](https://arxiv.org/abs/2505.05335)). Citation in [docs/credits.md](docs/credits.md).
