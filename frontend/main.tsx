import { useState } from "react";
import { createRoot } from "react-dom/client";
import AdminDashboard from "./AdminDashboard";
import Login01 from "./Login01";
import Navigation from "./Navigation";
import Remote from "./Remote";

type Page = "home" | "titanic" | "login" | "admin";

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

function TitanicPage() {
  return (
    <main className="home-page">
      <h1 className="titanic-title">Titanic</h1>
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
  return (
    <div className="with-remote">
      <Remote homeActive={page === "home"} onHome={() => setPage("home")} />
      <Navigation
        loggedIn={page === "admin"}
        titanicActive={page === "titanic"}
        onTitanic={() => setPage("titanic")}
        onLogin={() => setPage("login")}
        onLogout={() => setPage("home")}
      />
      {page === "admin" ? (
        <AdminDashboard onLogout={() => setPage("home")} />
      ) : page === "titanic" ? (
        <TitanicPage />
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