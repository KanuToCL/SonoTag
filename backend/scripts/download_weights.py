"""Download the OpenFLAM checkpoint and RoBERTa text encoder (~1.3 GB).

Fills the same folder the backend reads at startup (see resolve_model_dir):
FLAM_MODEL_PATH if set, otherwise <repo>/openflam_ckpt. Safe to re-run; files
already downloaded are reused.

Usage (from the repository root, with the backend venv active):
    python backend/scripts/download_weights.py
"""

import os
import sys

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, BACKEND_DIR)

from app.services.flam import REPO_MODEL_DIR, resolve_model_dir  # noqa: E402


def main() -> int:
    try:
        import openflam
    except ImportError:
        print("OpenFLAM is not installed. Run `pip install -e openflam` first.")
        return 1

    if not os.getenv("FLAM_MODEL_PATH"):
        os.makedirs(REPO_MODEL_DIR, exist_ok=True)
    target = resolve_model_dir()
    print(f"Downloading FLAM weights into {target} ...")
    openflam.OpenFLAM(model_name="v1-base", default_ckpt_path=target)
    print("FLAM weights ready.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
