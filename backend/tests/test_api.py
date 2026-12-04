import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_root():
    response = client.get("/")
    assert response.status_code == 200


def test_health():
    response = client.get("/health")
    assert response.status_code == 200


def test_metadata_cid_kosong():
    response = client.get("/api/ipfs/metadata/")
    assert response.status_code in (404, 405)


def test_creator_status_tanpa_wallet():
    response = client.get("/api/creators/registration-status")
    assert response.status_code in (400, 422)


def test_creator_nonce_tanpa_wallet():
    response = client.get("/api/creators/nonce")
    assert response.status_code in (400, 422)