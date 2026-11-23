# SonoTag

SonoTag lets you describe a sound in words and see when it occurs in a live
microphone signal or a media clip. A React interface displays the spectrogram
and sound-tag scores. A Python backend runs OpenFLAM inference on CPU or CUDA.

## What you get today
- Select a microphone and monitor its live level, or load a supported YouTube,
  Vimeo, or SoundCloud link for analysis.
- Enter sound labels and inspect how each label's score changes over time.
- Real-time spectrogram with adjustable frequency range.
- System Snapshot panel with host specs (backend) and browser caps.
- The backend suggests a buffer duration based on the host's CPU core count.

## Quick start
Windows:
```bat
install.bat
run.bat
```

macOS:
```bash
chmod +x *.command
./install.command
./run.command
```

## Requirements
- Python 3.10-3.12 (3.11 recommended for OpenFLAM). Install scripts can prompt to install 3.11.
- Node.js 18+ (npm included)
- Git (used by the installers to fetch OpenFLAM if its source is missing)

## Architecture
- `frontend/`: Vite + React UI.
- `backend/`: FastAPI service for media preparation, OpenFLAM inference, and host diagnostics.
- `docs/roadmap.md`: product vision, milestones, and next steps.

## Notes
- Browser hardware metrics can be capped by privacy settings; host specs come
  from the backend.
- The OpenFLAM source is included in `openflam/`. Sound tagging requires the model weights.
- OpenFLAM is under a non-commercial license; review before deployment.
- For more details, see `docs/dev.md`, `docs/roadmap.md`, and
  `docs/flam_integration.md`.
- The install scripts can optionally download the FLAM model weights.
- Install scripts will recreate `backend/.venv` if it was created with an unsupported Python version.
