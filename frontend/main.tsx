import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import AdminDashboard from "./AdminDashboard";
import Login01 from "./Login01";
import Navigation from "./Navigation";
import Remote from "./Remote";
import Saju from "./Saju";
import Titanic from "./Titanic";

type Page = "home" | "titanic" | "saju" | "login" | "admin";

const HOME_TABS = ["One", "Two", "Three", "Four"];
const QUIZ_QUESTION = "Q: 타이타닉에 승객은 총 몇 명인가?";
const QUIZ_ANSWER = "A: 약 1,317명 (승무원 포함 탑승 인원 약 2,224명)";

function HomePage() {
  const [activeTab, setActiveTab] = useState(HOME_TABS[0]);
  const [answerVisible, setAnswerVisible] = useState(false);

  return (
    <main className="home-page">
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

        <div className="home-feature" aria-label="주요 콘텐츠 영역">
          [Full Width Container]
        </div>

        <div className="home-groups">
          <fieldset className="home-group">
            <legend>Group Name</legend>
            <p className="home-quiz-text">{QUIZ_QUESTION}</p>
            <button
              aria-controls="home-quiz-answer"
              aria-expanded={answerVisible}
              className="home-quiz-button"
              onClick={() => setAnswerVisible(true)}
              type="button"
            >
              정답 확인
            </button>
          </fieldset>
          <fieldset className="home-group">
            <legend>Group Name</legend>
            <div aria-live="polite" id="home-quiz-answer">
              {answerVisible && (
                <p className="home-quiz-text">{QUIZ_ANSWER}</p>
              )}
            </div>
          </fieldset>
        </div>
      </section>
    </main>
  );
}

const THEME_KEY = "meetmooai-theme";

function readStoredDarkMode() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false;
  }
}

const PAGE_PATHS: Record<Page, string> = {
  home: "/",
  titanic: "/titanic",
  saju: "/saju",
  login: "/login",
  admin: "/admin",
};

// 주소만으로 열 수 있는 화면. admin은 로그인 성공 후에만 보여야 하므로 제외한다.
function readPageFromLocation(): Page {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page: Page =
    path === PAGE_PATHS.titanic
      ? "titanic"
      : path === PAGE_PATHS.saju
        ? "saju"
        : path === PAGE_PATHS.login
          ? "login"
          : "home";
  if (path !== PAGE_PATHS[page]) {
    window.history.replaceState(null, "", PAGE_PATHS[page]);
  }
  return page;
}

function App() {
  const [page, setPageState] = useState<Page>(readPageFromLocation);
  const [darkMode, setDarkMode] = useState(readStoredDarkMode);

  const setPage = (next: Page) => {
    if (window.location.pathname !== PAGE_PATHS[next]) {
      window.history.pushState(null, "", PAGE_PATHS[next]);
    }
    setPageState(next);
  };

  useEffect(() => {
    // 브라우저 뒤로/앞으로 가기에 맞춰 화면을 바꾼다.
    const handlePopState = () => setPageState(readPageFromLocation());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // 저장소를 쓸 수 없으면 선택이 새로고침 후 유지되지 않을 뿐, 화면 전환은 동작한다.
    }
  }, [darkMode]);

  if (page === "login") {
    return (
      <Login01
        onBack={() => setPage("home")}
        onLoginSuccess={() => setPage("admin")}
      />
    );
  }
  return (
    <div className="with-remote">
      <Remote homeActive={page === "home"} onHome={() => setPage("home")} />
      <Navigation
        darkMode={darkMode}
        loggedIn={page === "admin"}
        onToggleDarkMode={() => setDarkMode((current) => !current)}
        titanicActive={page === "titanic"}
        sajuActive={page === "saju"}
        onHome={() => setPage("home")}
        onTitanic={() => setPage("titanic")}
        onSaju={() => setPage("saju")}
        onLogin={() => setPage("login")}
        onLogout={() => setPage("home")}
      />
      {page === "admin" ? (
        <AdminDashboard onLogout={() => setPage("home")} />
      ) : page === "titanic" ? (
        <Titanic />
      ) : page === "saju" ? (
        <Saju />
      ) : (
        <HomePage />
      )}
    </div>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Root element "#root" not found');
}

createRoot(rootElement).render(<App />);