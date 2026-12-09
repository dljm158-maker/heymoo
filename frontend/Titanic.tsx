import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { API_BASE_URL } from "./api";

// ── 백엔드 POST로 전송하는 단계별 통계 ──
const STEP_STATS = [
  { step: "1. 데이터 탐색", label: "학습 데이터", value: "891명" },
  { step: "2. 전처리", label: "테스트 데이터", value: "418명" },
  { step: "3. 모델 학습", label: "학습 데이터 생존자", value: "342명" },
  { step: "4. 생존 예측", label: "학습 데이터 생존율", value: "38.4%" },
];

const MODEL_ACCURACIES = [
  { name: "Logistic Regression", percent: 79 },
  { name: "Decision Tree", percent: 77 },
  { name: "Random Forest", percent: 82 },
  { name: "KNN", percent: 75 },
];

const SEX_OPTIONS = [
  { value: "female", label: "여성" },
  { value: "male", label: "남성" },
] as const;

const PCLASS_OPTIONS = [
  { value: 1, label: "1등석" },
  { value: 2, label: "2등석" },
  { value: 3, label: "3등석" },
] as const;

type Sex = (typeof SEX_OPTIONS)[number]["value"];
type Pclass = (typeof PCLASS_OPTIONS)[number]["value"];
type Passenger = { sex: Sex; age: number; pclass: Pclass };
type Prediction = "생존" | "사망";
// GET /titanic 응답 항목 — STEP_STATS의 4개 칸과 같은 순서
const SUMMARY_KEYS = [
  "training_count",
  "test_count",
  "survivor_count",
  "survival_rate",
] as const;
type TitanicSummary = Record<(typeof SUMMARY_KEYS)[number], number>;

const TITANIC_API_URL = `${API_BASE_URL}/titanic`;

const DEFAULT_PASSENGER: Passenger = { sex: "female", age: 25, pclass: 1 };
const MAX_AGE = 120;

function isTitanicSummary(body: unknown): body is TitanicSummary {
  if (typeof body !== "object" || body === null) return false;
  const record = body as Record<string, unknown>;
  return SUMMARY_KEYS.every(
    (key) => typeof record[key] === "number" && Number.isFinite(record[key]),
  );
}

// TODO: 백엔드 API로 교체 — 지금은 백엔드 연결 전 임시 규칙이다.
function predictSurvival({ sex, age, pclass }: Passenger): Prediction {
  if (sex === "female" && pclass <= 2) return "생존";
  if (age <= 12) return "생존";
  return "사망";
}

export default function Titanic() {
  const [sex, setSex] = useState<Sex>(DEFAULT_PASSENGER.sex);
  const [ageText, setAgeText] = useState(String(DEFAULT_PASSENGER.age));
  const [pclass, setPclass] = useState<Pclass>(DEFAULT_PASSENGER.pclass);
  const [prediction, setPrediction] = useState<Prediction>(() =>
    predictSurvival(DEFAULT_PASSENGER),
  );
  const [stepValues, setStepValues] = useState<string[] | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loadError, setLoadError] = useState("");
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(TITANIC_API_URL, { method: "GET", signal: controller.signal })
      .then(async (response) => {
        const body: unknown = await response.json().catch(() => null);
        if (!response.ok || !isTitanicSummary(body)) {
          setLoadError(
            `단계별 통계를 백엔드에서 불러오지 못했습니다. (HTTP ${response.status})`,
          );
          return;
        }
        // 생존율만 퍼센트 단위(%)를 붙여 표시한다.
        setStepValues(
          SUMMARY_KEYS.map((key) =>
            key === "survival_rate" ? `${body[key]}%` : String(body[key]),
          ),
        );
        setLoadError("");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError("백엔드에 연결할 수 없어 단계별 통계를 불러오지 못했습니다.");
      });

    fetch(TITANIC_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ step_stats: STEP_STATS }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const body: unknown = await response.json().catch(() => null);
        const received =
          typeof body === "object" && body !== null && "received" in body
            ? body.received
            : undefined;
        if (!response.ok || received !== STEP_STATS.length) {
          setSendError(
            `단계별 통계를 백엔드에 전달하지 못했습니다. (HTTP ${response.status})`,
          );
          return;
        }
        setSendError("");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setSendError("백엔드에 연결할 수 없어 단계별 통계를 전달하지 못했습니다.");
      });
    return () => controller.abort();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const age = Number(ageText);
    if (ageText.trim() === "" || !Number.isFinite(age) || age < 0 || age > MAX_AGE) {
      setErrorMessage(`나이는 0에서 ${MAX_AGE} 사이의 숫자로 입력해 주세요.`);
      return;
    }
    setErrorMessage("");
    setPrediction(predictSurvival({ sex, age, pclass }));
  }

  return (
    <main className="home-page titanic-page">
      <img
        className="titanic-hero"
        src="/titanic-hero.jpg"
        alt="밤바다에서 침몰하는 타이타닉호 그림"
      />

      <section className="titanic-card" aria-labelledby="titanic-title">
        <header className="titanic-card-header">
          <svg className="titanic-card-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 14h18l-2.5 6h-13z" />
            <path d="M6 14V9h12v5M9 9V5h6v4M12 5V2" />
          </svg>
          <div className="titanic-card-title">
            <h1 id="titanic-title">타이타닉 생존자 예측</h1>
            <p>Titanic · Machine Learning Project</p>
          </div>
          <span className="titanic-badge">실습 프로젝트 01</span>
        </header>

        <div className="titanic-steps">
          {STEP_STATS.map((stat, index) => (
            <section className="titanic-step" key={stat.step}>
              <h2>{stat.step}</h2>
              <div className="titanic-box">
                <p className="titanic-muted">{stat.label}</p>
                <p className="titanic-step-value">
                  {stepValues
                    ? stepValues[index]
                    : loadError
                      ? "-"
                      : "불러오는 중..."}
                </p>
              </div>
            </section>
          ))}
        </div>
        {sendError && (
          <p className="titanic-form-error" role="alert">
            {sendError}
          </p>
        )}
        {loadError && (
          <p className="titanic-form-error" role="alert">
            {loadError}
          </p>
        )}

        <div className="titanic-panels">
          <section className="titanic-box" aria-labelledby="titanic-models">
            <h2 id="titanic-models">알고리즘 성능 비교</h2>
            <p className="titanic-muted">정확도 · 예시 데이터</p>
            <ul className="titanic-bars">
              {MODEL_ACCURACIES.map((model) => (
                <li key={model.name}>
                  <div className="titanic-bar-label">
                    <span>{model.name}</span>
                    <span>{model.percent}%</span>
                  </div>
                  <div className="titanic-bar-track" aria-hidden="true">
                    <div
                      className="titanic-bar-fill"
                      style={{ width: `${model.percent}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="titanic-box" aria-labelledby="titanic-predict">
            <h2 id="titanic-predict">나의 생존 가능성 예측</h2>
            <p className="titanic-muted">내가 타이타닉에 탑승했다면?</p>
            <form className="titanic-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="titanic-sex">성별</label>
              <select
                id="titanic-sex"
                onChange={(event) => setSex(event.target.value as Sex)}
                value={sex}
              >
                {SEX_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <label htmlFor="titanic-age">나이</label>
              <input
                id="titanic-age"
                inputMode="numeric"
                max={MAX_AGE}
                min={0}
                onChange={(event) => setAgeText(event.target.value)}
                type="number"
                value={ageText}
              />

              <label htmlFor="titanic-pclass">객실 등급</label>
              <select
                id="titanic-pclass"
                onChange={(event) =>
                  setPclass(Number(event.target.value) as Pclass)
                }
                value={pclass}
              >
                {PCLASS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <button type="submit">생존 예측하기</button>
              {errorMessage && (
                <p className="titanic-form-error" role="alert">
                  {errorMessage}
                </p>
              )}
            </form>

            <div className="titanic-box titanic-result" aria-live="polite">
              <p className="titanic-muted">예측 결과 예시</p>
              <p className="titanic-result-value">{prediction}</p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
