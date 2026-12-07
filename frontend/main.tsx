import { useState } from "react";
import { createRoot } from "react-dom/client";
import AdminDashboard from "./AdminDashboard";
import Login01 from "./Login01";

type Page = "home" | "login" | "admin";

const HOME_TABS = ["One", "Two", "Three", "Four"];

function HomePage({ onLogin }: { onLogin: () => void }) {
  const [activeTab, setActiveTab] = useState(HOME_TABS[0]);

  return (
    <main className="home-page">
      <header className="home-header">
        <a className="home-link" href="/" aria-label="홈">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
          </svg> MeetMooai
        </a>

        <label className="home-search">
          <span className="visually-hidden">검색</span>
          <input type="search" placeholder="Search..." />
        </label>

        <div className="home-account">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v2z" />
          </svg>
          <button className="home-login" onClick={onLogin} type="button">
            Log-in
          </button>
        </div>
      </header>

      <section className="home-content" aria-label="메인 콘텐츠">
        <nav className="home-tabs" aria-label="콘텐츠 탭">
          {HOME_TABS.map((tab) => (
            <button
              aria-pressed={activeTab === tab}
              className={activeTab === tab ? "home-tab active" : "home-tab"}
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="home-feature" aria-label="주요 콘텐츠 영역" />

        <h4>Quiz 01: 타이타닉에 승객은 총 몇명인가 ?</h4>
        <button
          type="button"
          onClick={() => alert("정답은 891명입니다.")}
          style={{
            background: "transparent",
            border: "1px solid currentColor",
            color: "inherit",
            padding: "4px 8px",
          }}
        >
          정답 확인
        </button>

        <div className="home-groups">
          <fieldset className="home-group home-group-small">
            <legend>Group Name</legend>
          </fieldset>
          <fieldset className="home-group home-group-large">
            <legend>Group Name</legend>
          </fieldset>
        </div>
      </section>

      <footer className="home-footer" aria-label="페이지 하단" />
    </main>
  );
}

function App() {
  const [page, setPage] = useState<Page>("home");

  if (page === "login") {
    return (
      <Login01
        onBack={() => setPage("home")}
        onLoginSuccess={() => setPage("admin")}
      />
    );
  }
  if (page === "admin") {
    return <AdminDashboard onLogout={() => setPage("home")} />;
  }
  return <HomePage onLogin={() => setPage("login")} />;
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element "#root" not found');
}

createRoot(rootElement).render(<App />);