import io
from PIL import Image
from fastapi.testclient import TestClient
from app.main import app
import app.main as main

client = TestClient(app)


def gambar_valid():
    buffer = io.BytesIO()
    Image.new("RGB", (10, 10)).save(buffer, format="PNG")
    return buffer.getvalue()


def test_upload_gambar_rusak(monkeypatch):
    monkeypatch.setattr(main, "PINATA_JWT", "dummy")
    response = client.post("/api/artworks/upload", data={
        "title": "Tes", "description": "Tes",
        "category": "Foto", "creator": "Tester"
    }, files={"file": ("rusak.png", b"bukan gambar", "image/png")})
    assert response.status_code == 400


def test_upload_format_salah(monkeypatch):
    monkeypatch.setattr(main, "PINATA_JWT", "dummy")
    response = client.post("/api/artworks/upload", data={
        "title": "Tes", "description": "Tes",
        "category": "Foto", "creator": "Tester"
    }, files={"file": ("tes.gif", b"data", "image/gif")})
    assert response.status_code == 400


def test_upload_file_kosong(monkeypatch):
    monkeypatch.setattr(main, "PINATA_JWT", "dummy")
    response = client.post("/api/artworks/upload", data={
        "title": "Tes", "description": "Tes",
        "category": "Foto", "creator": "Tester"
    }, files={"file": ("kosong.png", b"", "image/png")})
    assert response.status_code == 400


def test_upload_melebihi_batas(monkeypatch):
    monkeypatch.setattr(main, "PINATA_JWT", "dummy")
    response = client.post("/api/artworks/upload", data={
        "title": "Tes", "description": "Tes",
        "category": "Foto", "creator": "Tester"
    }, files={"file": ("besar.png", b"x" * (main.MAX_FILE_SIZE + 1), "image/png")})
    assert response.status_code == 400


def test_upload_pinata_tidak_dikonfigurasi(monkeypatch):
    monkeypatch.setattr(main, "PINATA_JWT", "")
    response = client.post("/api/artworks/upload", data={
        "title": "Tes", "description": "Tes",
        "category": "Foto", "creator": "Tester"
    }, files={"file": ("tes.png", gambar_valid(), "image/png")})
    assert response.status_code == 500