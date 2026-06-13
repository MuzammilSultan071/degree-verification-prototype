from fastapi.testclient import TestClient

from main import app
from hash_certificate import hash_certificate_data, verify_hash_match


client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert "message" in response.json()


def test_hash_consistency():
    data = {
        "name": "Rahul Sharma",
        "roll_number": "12345",
        "certificate_id": "CERT001",
        "marks": "89",
        "date": "12/06/2026"
    }
    h1 = hash_certificate_data(data)
    h2 = hash_certificate_data(data)
    assert h1 == h2
    assert verify_hash_match(data, h1) is True


def test_verify_demo_without_file():
    response = client.post("/verify/demo")
    assert response.status_code == 422