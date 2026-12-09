from fastapi.testclient import TestClient

from main import app
from titanic.service.titanic_service import TitanicService

client = TestClient(app)

STEP_STATS = [
    {"step": "1. 데이터 탐색", "label": "학습 데이터", "value": "891명"},
    {"step": "2. 전처리", "label": "테스트 데이터", "value": "418명"},
]


def test_gets_summary_from_csv_data():
    response = client.get("/titanic")
    assert response.status_code == 200
    assert response.json() == {
        "training_count": 891,
        "test_count": 418,
        "survivor_count": 342,
        "survival_rate": 38.4,
    }


def test_reports_error_when_train_data_is_unreadable(monkeypatch):
    def raise_os_error(self):
        raise FileNotFoundError("train.csv")

    monkeypatch.setattr(TitanicService, "extract_train_data", raise_os_error)
    response = client.get("/titanic")
    assert response.status_code == 500
    assert response.json() == {
        "detail": "타이타닉 데이터(train.csv, test.csv)를 읽지 못했습니다."
    }


def test_receives_step_stats_payload():
    response = client.post("/titanic", json={"step_stats": STEP_STATS})
    assert response.status_code == 200
    assert response.json() == {"received": 2, "step_stats": STEP_STATS}


def test_rejects_empty_list():
    assert client.post("/titanic", json={"step_stats": []}).status_code == 422


def test_rejects_missing_field():
    response = client.post(
        "/titanic", json={"step_stats": [{"step": "1", "label": "x"}]}
    )
    assert response.status_code == 422
