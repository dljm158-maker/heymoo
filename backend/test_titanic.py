from fastapi.testclient import TestClient

from main import app

client = TestClient(app)

STEP_STATS = [
    {"step": "1. 데이터 탐색", "label": "학습 데이터", "value": "891명"},
    {"step": "2. 전처리", "label": "테스트 데이터", "value": "418명"},
]


def test_gets_summary_with_zero_values():
    response = client.get("/titanic")
    assert response.status_code == 200
    assert response.json() == {
        "training_count": 0,
        "test_count": 0,
        "survivor_count": 0,
        "survival_rate": 0,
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
