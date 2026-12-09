type NavigationProps = {
  darkMode: boolean;
  loggedIn: boolean;
  onToggleDarkMode: () => void;
  titanicActive: boolean;
  sajuActive: boolean;
  onHome: () => void;
  onTitanic: () => void;
  onSaju: () => void;
  onLogin: () => void;
  onLogout: () => void;
};

export default function Navigation({
  darkMode,
  loggedIn,
  onToggleDarkMode,
  titanicActive,
  sajuActive,
  onHome,
  onTitanic,
  onSaju,
  onLogin,
  onLogout,
}: NavigationProps) {
  return (
    <header className="home-header">
      <div className="home-identity">
        <button
          aria-label="메인 페이지로 이동"
          className="home-logo-button"
          onClick={onHome}
          title="홈"
          type="button"
        >
          <img className="home-logo" src="/logo-mark.png" alt="" />
        </button>
        <span className="home-name">Hey, MUMU</span>
      </div>

      {/* 가운데 열: 위에는 바로가기 아이콘(왼쪽부터 차례로 추가), 아래에는 검색창 */}
      <div className="home-center">
        {/* 새 아이콘은 home-shortcut 버튼을 타이타닉 다음에 같은 모양으로 추가한다. */}
        <nav className="home-shortcuts" aria-label="바로가기">
          <button
            aria-current={titanicActive ? "page" : undefined}
            aria-label="타이타닉"
            className="home-shortcut"
            onClick={onTitanic}
            title="타이타닉"
            type="button"
          >
            <img className="home-shortcut-image" src="/titanic.png" alt="" />
          </button>
          <button
            aria-current={sajuActive ? "page" : undefined}
            aria-label="사주"
            className="home-shortcut"
            onClick={onSaju}
            title="사주"
            type="button"
          >
            <img className="home-shortcut-image" src="/saju.svg" alt="" />
          </button>
        </nav>

        <label className="home-search">
          <span className="visually-hidden">검색</span>
          <svg className="home-search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input type="search" placeholder="Search..." />
        </label>
      </div>

      <div className="home-account">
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
