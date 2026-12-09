type NavigationProps = {
  darkMode: boolean;
  loggedIn: boolean;
  onToggleDarkMode: () => void;
  titanicActive: boolean;
  onHome: () => void;
  onTitanic: () => void;
  onLogin: () => void;
  onLogout: () => void;
};

export default function Navigation({
  darkMode,
  loggedIn,
  onToggleDarkMode,
  titanicActive,
  onHome,
  onTitanic,
  onLogin,
  onLogout,
}: NavigationProps) {
  return (
    <header className="home-header">
      <div className="home-brand">
        <div className="home-identity">
          <button
            aria-label="메인 페이지로 이동"
            className="home-logo-button"
            onClick={onHome}
            title="홈"
            type="button"
          >
            <img className="home-logo" src="/logo.png" alt="" />
          </button>
          <span className="home-name">MeetMooAI</span>
        </div>
        <button
          aria-current={titanicActive ? "page" : undefined}
          className="home-titanic"
          onClick={onTitanic}
          type="button"
        >
          <img className="home-brand-image" src="/titanic.png" alt="" />
          <span className="home-brand-text">titanic</span>
        </button>
      </div>

      <label className="home-search">
        <span className="visually-hidden">검색</span>
        <input type="search" placeholder="Search..." />
      </label>

      <div className="home-account">
        <span className="home-avatar" aria-hidden="true" />
        <button
          className="home-login"
          onClick={loggedIn ? onLogout : onLogin}
          type="button"
        >
          {loggedIn ? "Log-out" : "Log-in"}
        </button>
        <button
          aria-checked={darkMode}
          aria-label="다크 모드"
          className="theme-toggle"
          onClick={onToggleDarkMode}
          role="switch"
          title={darkMode ? "라이트 모드로 전환" : "다크 모드로 전환"}
          type="button"
        >
          <span className="theme-toggle-knob">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {darkMode ? (
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
                </>
              )}
            </svg>
          </span>
        </button>
      </div>
    </header>
  );
}
