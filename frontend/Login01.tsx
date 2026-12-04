import type { FormEvent } from "react";

export default function Login01() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <a className="login-brand" href="/" aria-label="내비서 홈">
          <span className="login-brand-mark" aria-hidden="true">
            N
          </span>
          <span>내비서</span>
        </a>

        <div className="login-card">
          <header className="login-header">
            <h1 id="login-title">다시 오신 것을 환영합니다</h1>
            <p>계정에 로그인해 내비서를 계속 이용하세요.</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">이메일</label>
              <input
                autoComplete="email"
                id="login-email"
                name="email"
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
                required
                type="password"
              />
            </div>

            <button className="login-submit" type="submit">
              로그인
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
