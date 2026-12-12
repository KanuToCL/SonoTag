# Local Development

Setup, run and test commands live in the [README](../README.md). This page
covers the day-to-day loop.

## Backend

```bash
source backend/.venv/bin/activate        # Windows: backend\.venv\Scripts\activate
cd backend
uvicorn app.main:app --reload --port 8000
pytest
```

- Dependencies are pinned: `requirements.txt` lists direct dependencies,
  `constraints.txt` pins every resolved package. Install with
  `-c constraints.txt` so OpenFLAM's dependencies resolve to the same versions.
- To change a dependency, edit `requirements.txt`, install into a clean venv,
  and regenerate `constraints.txt` with `pip freeze --exclude-editable`.
- The model loads once at startup (`app/services/flam.py`). If it fails, the
  reason is returned by `GET /model-status` and in every 503 from the inference
  routes.

## Frontend

```bash
cd frontend
npm ci
npm run dev
```

- Vite proxies the API routes to `http://localhost:8000` (see `vite.config.ts`).
- To point the UI elsewhere, set `VITE_API_BASE_URL` in `frontend/.env.local`.

## Notes

- Browser hardware metrics can be capped by privacy settings; host specs come
  from the backend's `/system-info`.
- For FLAM integration details, see `docs/flam_integration.md`.
