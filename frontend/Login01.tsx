import { useState } from "react";
import type { FormEvent } from "react";
import { API_BASE_URL } from "./api";

type Login01Props = {
  onBack: () => void;
  onLoginSuccess: () => void;
};

function hasErrorDetail(value: unknown): value is { detail: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "detail" in value &&
    typeof value.detail === "string"
  );
}

function isSuccessfulLogin(value: unknown): value is { authenticated: true } {
  return (
    typeof value === "object" &&
    value !== null &&
    "authenticated" in value &&
    value.authenticated === true
  );
}

export default function Login01({ onBack, onLoginSuccess }: Login01Props) {
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    if (typeof email !== "string" || typeof password !== "string") {
      setErrorMessage("이메일과 비밀번호를 입력해 주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      let responseBody: unknown;
      try {
        responseBody = await response.json();
      } catch {
        setErrorMessage("인증 서버에서 올바르지 않은 응답을 받았습니다.");
        return;
      }

      if (!response.ok) {
        setErrorMessage(
          hasErrorDetail(responseBody)
            ? responseBody.detail
            : `로그인에 실패했습니다. (HTTP ${response.status})`,
        );
        return;
      }

      if (!isSuccessfulLogin(responseBody)) {
        setErrorMessage("인증 서버에서 올바르지 않은 응답을 받았습니다.");
        return;
      }

      onLoginSuccess();
    } catch (error) {
      setErrorMessage(
        error instanceof TypeError
          ? "백엔드에 연결할 수 없습니다."
          : error instanceof Error
            ? `로그인 요청 중 오류가 발생했습니다: ${error.message}`
            : "로그인 요청 중 알 수 없는 오류가 발생했습니다.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page">
      <button className="login-back" onClick={onBack} type="button">
        <span aria-hidden="true">←</span>
        메인으로
      </button>
      <section className="login-panel" aria-labelledby="login-title">
        <a className="login-brand" href="/" aria-label="meetmooai 홈">
          <span className="login-brand-mark" aria-hidden="true">
            M
          </span>
          <span>meetmooai</span>
        </a>

        <div className="login-card">
          <header className="login-header">
            <h1 id="login-title">다시 오신 것을 환영합니다</h1>
            <p>계정에 로그인해 meetmooai를 계속 이용하세요.</p>
          </header>

          {errorMessage && (
            <p className="login-error" role="alert">
              {errorMessage}
            </p>
          )}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">이메일</label>
              <input
                autoComplete="email"
                id="login-email"
                name="email"
                onChange={() => setErrorMessage("")}
                placeholder="name@example.com"
                required
                type="email"
              />
            </div>

            <div className="login-field">
              <div className="login-label-row">
                <label htmlFor="login-password">비밀번호</label>
                <a href="#forgot-password">비밀번호를 잊으셨나요?</a>
              </div>
              <input
                autoComplete="current-password"
                id="login-password"
                name="password"
                onChange={() => setErrorMessage("")}
                required
                type="password"
              />
            </div>

            <button
              className="login-submit"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "로그인 중..." : "로그인"}
            </button>

            <div className="login-divider" aria-hidden="true">
              <span>또는</span>
            </div>

            <button className="login-secondary" type="button">
              <span className="login-google-mark" aria-hidden="true">
                G
              </span>
              Google로 계속하기
            </button>
          </form>

          <p className="login-signup">
            계정이 없으신가요? <a href="#signup">회원가입</a>
          </p>
        </div>

        <p className="login-terms">
          계속 진행하면 서비스 이용약관 및 개인정보 처리방침에 동의하게 됩니다.
        </p>
      </section>
    </main>
  );
}
