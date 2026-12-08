type NavigationProps = {
  loggedIn: boolean;
  titanicActive: boolean;
  onTitanic: () => void;
  onLogin: () => void;
  onLogout: () => void;
};

export default function Navigation({
  loggedIn,
  titanicActive,
  onTitanic,
  onLogin,
  onLogout,
}: NavigationProps) {
  return (
    <header className="home-header">
      <div className="home-brand">
        <img className="home-logo" src="/logo.png" alt="" />
        <a className="home-link" href="/">
          MeetMooai
        </a>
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
      </div>
    </header>
  );
}
