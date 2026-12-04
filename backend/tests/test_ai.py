import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from fastapi.testclient import TestClient
from app.main import app
import app.main as main
import io
from PIL import Image

client = TestClient(app)


def buat_gambar():
    buffer = io.BytesIO()
    Image.new("RGB", (224, 224)).save(buffer, format="PNG")
    return buffer.getvalue()


def test_ai_model_tidak_tersedia(monkeypatch):
    def gagal(data):
        raise FileNotFoundError()

    monkeypatch.setattr(main, "predict_image", gagal)

    response = client.post(
        "/api/ai/predict",
        files={"file": ("tes.png", buat_gambar(), "image/png")}
    )

    assert response.status_code == 503
    assert response.json()["detail"] == "Model AI belum tersedia"


def test_ai_prediksi_berhasil(monkeypatch):
    def berhasil(data):
        return {"category": "Foto", "confidence": 0.95}

    monkeypatch.setattr(main, "predict_image", berhasil)

    response = client.post(
        "/api/ai/predict",
        files={"file": ("tes.png", buat_gambar(), "image/png")}
    )

    assert response.status_code == 200
    assert response.json()["success"] is True
