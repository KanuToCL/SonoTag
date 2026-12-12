"""API smoke tests that run without the FLAM weights (lifespan is not started)."""

import sys

import pytest
from app.constants import DEFAULT_PROMPTS
from app.main import app
from app.services import flam
from app.state.model import set_flam_model, set_load_error, set_text_embeddings
from fastapi.testclient import TestClient


@pytest.fixture
def client():
    set_flam_model(None)
    set_text_embeddings(None)
    set_load_error(None)
    yield TestClient(app)
    set_load_error(None)


def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_prompts_lists_defaults(client):
    body = client.get("/prompts").json()
    assert body["prompts"] == DEFAULT_PROMPTS
    assert body["count"] == len(DEFAULT_PROMPTS)


def test_missing_openflam_is_reported_with_a_fix(client, monkeypatch):
    monkeypatch.setitem(sys.modules, "openflam", None)
    flam.load_model()

    status = client.get("/model-status").json()
    assert status["loaded"] is False
    assert "pip install -e openflam" in status["error"]

    response = client.post(
        "/classify", files={"audio": ("clip.wav", b"not audio", "audio/wav")}
    )
    assert response.status_code == 503
    assert "pip install -e openflam" in response.json()["detail"]


def test_model_dir_prefers_flam_model_path(monkeypatch, tmp_path):
    target = tmp_path / "weights"
    monkeypatch.setenv("FLAM_MODEL_PATH", str(target))
    assert flam.resolve_model_dir() == str(target)
    assert target.is_dir()


def test_model_dir_falls_back_to_user_cache(monkeypatch, tmp_path):
    monkeypatch.delenv("FLAM_MODEL_PATH", raising=False)
    monkeypatch.setattr(flam, "REPO_MODEL_DIR", str(tmp_path / "absent"))
    monkeypatch.setattr(flam, "USER_MODEL_DIR", str(tmp_path / "cache"))
    assert flam.resolve_model_dir() == str(tmp_path / "cache")
    assert (tmp_path / "cache").is_dir()
