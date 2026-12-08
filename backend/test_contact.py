import base64
import smtplib

import pytest
from fastapi.testclient import TestClient

import main

client = TestClient(main.app)
VALID = {"reply_to": "user@example.com", "message": "안녕하세요"}


class FakeSMTP:
    sent = []
    login_error = None

    def __init__(self, host, port, timeout):
        self.host, self.port, self.timeout = host, port, timeout
        self.tls = False

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False

    def starttls(self):
        self.tls = True

    def login(self, user, password):
        if FakeSMTP.login_error:
            raise FakeSMTP.login_error
        self.credentials = (user, password)

    def send_message(self, mail):
        FakeSMTP.sent.append((self, mail))
        return {}


@pytest.fixture(autouse=True)
def smtp(monkeypatch):
    FakeSMTP.sent = []
    FakeSMTP.login_error = None
    monkeypatch.setattr(main, "SMTP_HOST", "smtp.test")
    monkeypatch.setattr(main, "SMTP_PORT", 587)
    monkeypatch.setattr(main, "SMTP_USER", "sender@test")
    monkeypatch.setattr(main, "SMTP_PASSWORD", "dummy")
    monkeypatch.setattr(main, "CONTACT_RECIPIENT", "owner@test")
    monkeypatch.setattr(main.smtplib, "SMTP", FakeSMTP)


def test_sends_mail_with_attachment():
    body = {
        **VALID,
        "attachments": [
            {
                "filename": "C:\\dir\\note.txt",
                "content_base64": base64.b64encode(b"hello").decode(),
            }
        ],
    }
    response = client.post("/contact", json=body)

    assert response.status_code == 200
    assert response.json() == {"sent": True}
    server, mail = FakeSMTP.sent[0]
    assert (server.host, server.port, server.tls) == ("smtp.test", 587, True)
    assert server.credentials == ("sender@test", "dummy")
    assert mail["To"] == "owner@test"
    assert mail["From"] == "sender@test"
    assert mail["Reply-To"] == "user@example.com"
    assert "안녕하세요" in mail.get_body().get_content()
    attachment = next(mail.iter_attachments())
    assert attachment.get_filename() == "note.txt"
    assert attachment.get_content().strip() == "hello"


@pytest.mark.parametrize(
    "body",
    [
        {**VALID, "reply_to": "not-an-email"},
        {**VALID, "reply_to": "a@b.com\nBcc: x@y.com"},
        {**VALID, "message": "   "},
        {**VALID, "attachments": [{"filename": "a.exe", "content_base64": "aGk="}]},
        {**VALID, "attachments": [{"filename": "a.txt", "content_base64": "!!"}]},
        {
            **VALID,
            "attachments": [{"filename": "a.txt", "content_base64": "aGk="}] * 4,
        },
    ],
)
def test_rejects_invalid_input(body):
    response = client.post("/contact", json=body)

    assert response.status_code == 422
    assert FakeSMTP.sent == []


def test_rejects_oversized_attachment(monkeypatch):
    monkeypatch.setattr(main, "CONTACT_MAX_ATTACHMENT_BYTES", 3)
    body = {
        **VALID,
        "attachments": [{"filename": "a.txt", "content_base64": "aGVsbG8="}],
    }
    assert client.post("/contact", json=body).status_code == 422
    assert FakeSMTP.sent == []


def test_reports_missing_smtp_settings(monkeypatch):
    monkeypatch.setattr(main, "SMTP_PASSWORD", "")

    response = client.post("/contact", json=VALID)

    assert response.status_code == 503
    assert FakeSMTP.sent == []


def test_reports_authentication_failure():
    FakeSMTP.login_error = smtplib.SMTPAuthenticationError(535, b"bad")

    response = client.post("/contact", json=VALID)

    assert response.status_code == 502
    assert response.json()["detail"] == "메일 서버 인증에 실패했습니다."
    assert "dummy" not in response.text
