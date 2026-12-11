"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { apiUrl } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { PageContainer } from "@/components/site/page-container";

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

const TITANIC_API_URL = apiUrl("/titanic");
// STEP_STATS 칸 순서대로 누르면 이동할 페이지. 없는 칸은 누를 수 없다.
const STEP_PAGE_PATHS: readonly (string | undefined)[] = [
  "/titanic/train",
  "/titanic/test",
  "/titanic/survivors",
];

const DEFAULT_PASSENGER: Passenger = { sex: "female", age: 25, pclass: 1 };
const MAX_AGE = 120;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

// SUMMARY_KEYS의 4개 항목이 모두 유한한 숫자인지 확인한다.
function isTitanicSummary(body: unknown): body is TitanicSummary {
  return (
    typeof body === "object" &&
    body !== null &&
    "training_count" in body &&
    isFiniteNumber(body.training_count) &&
    "test_count" in body &&
    isFiniteNumber(body.test_count) &&
    "survivor_count" in body &&
    isFiniteNumber(body.survivor_count) &&
    "survival_rate" in body &&
    isFiniteNumber(body.survival_rate)
  );
}

// 선택 상자 값이 정해진 선택지에 있을 때만 그 값을 돌려준다.
function parseSex(value: string): Sex | undefined {
  return SEX_OPTIONS.find((option) => option.value === value)?.value;
}

function parsePclass(value: string): Pclass | undefined {
  return PCLASS_OPTIONS.find((option) => String(option.value) === value)?.value;
}

// TODO: 백엔드 API로 교체 — 지금은 백엔드 연결 전 임시 규칙이다.
function predictSurvival({ sex, age, pclass }: Passenger): Prediction {
  if (sex === "female" && pclass <= 2) return "생존";
  if (age <= 12) return "생존";
  return "사망";
}

const boxClass = "rounded-2xl border border-[#dcdcdc] p-5 dark:border-[#4a4e66]";
const mutedClass = "text-[13px] text-[#777] dark:text-muted-foreground";
const errorClass = "mt-2.5 text-[13px] font-[650]";
const formLabelClass = "mb-1.5 text-[13px] leading-normal font-normal text-[#777] dark:text-muted-foreground";
const fieldClass =
  "mb-4 h-[46px] rounded-xl border-[#dcdcdc] bg-white px-3.5 text-[15px] md:text-[15px] dark:border-[#4a4e66] dark:bg-[#15161f]";
const selectClass =
  "mb-4 w-full [&_select]:h-[46px] [&_select]:rounded-xl [&_select]:border-[#dcdcdc] [&_select]:bg-white [&_select]:pr-9 [&_select]:pl-3.5 [&_select]:text-[15px] dark:[&_select]:border-[#4a4e66] dark:[&_select]:bg-[#15161f]";

export function TitanicView() {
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
    <PageContainer className="gap-6">
      <Image
        alt="밤바다에서 침몰하는 타이타닉호 그림"
        className="block h-[min(42vh,360px)] w-[min(100%,800px)] self-center rounded-[20px] object-cover"
        height={519}
        priority
        src="/titanic-hero.png"
        width={1026}
      />

      <Card
        aria-labelledby="titanic-title"
        className="gap-0 overflow-visible rounded-[20px] border border-[#e2e2e2] p-8 text-[16px] text-[#2b2b2b] shadow-[0_2px_10px_rgb(0_0_0/4%)] ring-0 dark:border-[#353850] dark:text-foreground max-[760px]:p-5"
        role="region"
      >
        <header className="mb-7 flex flex-wrap items-start gap-3.5">
          <svg
            aria-hidden="true"
            className="size-9 flex-none fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
            viewBox="0 0 24 24"
          >
            <path d="M3 14h18l-2.5 6h-13z" />
            <path d="M6 14V9h12v5M9 9V5h6v4M12 5V2" />
          </svg>
          <div className="min-w-0 flex-1">
            <h1 className="text-[28px] font-[750]" id="titanic-title">
              타이타닉 생존자 예측
            </h1>
            <p className={`mt-1 ${mutedClass}`}>Titanic · Machine Learning Project</p>
          </div>
          <Badge className="h-auto flex-none rounded-full px-3.5 py-1.5 text-[12px] font-normal" variant="secondary">
            실습 프로젝트 01
          </Badge>
        </header>

        <div className="mb-5 grid grid-cols-4 gap-4 max-[760px]:grid-cols-2">
          {STEP_STATS.map((stat, index) => {
            const content = (
              <>
                <p className={mutedClass}>{stat.label}</p>
                <p className="mt-1.5 text-[26px] font-[750]">
                  {stepValues ? stepValues[index] : loadError ? "-" : "불러오는 중..."}
                </p>
              </>
            );
            const pagePath = STEP_PAGE_PATHS[index];
            return (
              <section key={stat.step}>
                <h2 className="mb-2.5 text-[13px] font-bold">{stat.step}</h2>
                {/* 학습·테스트 데이터 칸을 누르면 각 목록 페이지로 이동한다. 마우스를 올리면 헤더 로고와 같은 효과를 준다. */}
                {pagePath ? (
                  <Link
                    className={`${boxClass} block transition-[transform,filter] duration-150 hover:scale-105 hover:brightness-[1.08] hover:drop-shadow-[0_2px_4px_rgb(0_0_0/20%)]`}
                    href={pagePath}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className={boxClass}>{content}</div>
                )}
              </section>
            );
          })}
        </div>
        {sendError && (
          <p className={errorClass} role="alert">
            {sendError}
          </p>
        )}
        {loadError && (
          <p className={errorClass} role="alert">
            {loadError}
          </p>
        )}

        <div className="grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
          <section aria-labelledby="titanic-models" className={boxClass}>
            <h2 className="mb-1 text-[20px] font-[750]" id="titanic-models">
              알고리즘 성능 비교
            </h2>
            <p className={mutedClass}>정확도 · 예시 데이터</p>
            <ul className="mt-6 grid gap-5">
              {MODEL_ACCURACIES.map((model) => (
                <li key={model.name}>
                  <Progress
                    className="gap-x-3 gap-y-2 [&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-indicator]]:bg-[#4a4a4a] dark:[&_[data-slot=progress-indicator]]:bg-[#c9ccda] [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]]:bg-[#e5e5e5] dark:[&_[data-slot=progress-track]]:bg-[#353850]"
                    value={model.percent}
                  >
                    <ProgressLabel className="text-[14px] font-normal">{model.name}</ProgressLabel>
                    <ProgressValue className="text-[14px] text-inherit" />
                  </Progress>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="titanic-predict" className={boxClass}>
            <h2 className="mb-1 text-[20px] font-[750]" id="titanic-predict">
              나의 생존 가능성 예측
            </h2>
            <p className={mutedClass}>내가 타이타닉에 탑승했다면?</p>
            <form className="mt-[18px] flex flex-col" noValidate onSubmit={handleSubmit}>
              <Label className={formLabelClass} htmlFor="titanic-sex">
                성별
              </Label>
              <NativeSelect
                className={selectClass}
                id="titanic-sex"
                onChange={(event) => {
                  const next = parseSex(event.target.value);
                  if (next) setSex(next);
                }}
                value={sex}
              >
                {SEX_OPTIONS.map((option) => (
                  <NativeSelectOption key={option.value} value={option.value}>
                    {option.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>

              <Label className={formLabelClass} htmlFor="titanic-age">
                나이
              </Label>
              <Input
                className={fieldClass}
                id="titanic-age"
                inputMode="numeric"
                max={MAX_AGE}
                min={0}
                onChange={(event) => setAgeText(event.target.value)}
                type="number"
                value={ageText}
              />

              <Label className={formLabelClass} htmlFor="titanic-pclass">
                객실 등급
              </Label>
              <NativeSelect
                className={selectClass}
                id="titanic-pclass"
                onChange={(event) => {
                  const next = parsePclass(event.target.value);
                  if (next) setPclass(next);
                }}
                value={pclass}
              >
                {PCLASS_OPTIONS.map((option) => (
                  <NativeSelectOption key={option.value} value={option.value}>
                    {option.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>

              <Button
                className="h-12 rounded-[14px] bg-[#3f3f3f] text-[15px] font-[650] text-white hover:bg-[#2b2b2b] dark:bg-[#e6e7ee] dark:text-[#15161f] dark:hover:bg-white"
                type="submit"
              >
                생존 예측하기
              </Button>
              {errorMessage && (
                <p className={errorClass} role="alert">
                  {errorMessage}
                </p>
              )}
            </form>

            <div aria-live="polite" className={`${boxClass} mt-4 text-center`}>
              <p className={mutedClass}>예측 결과 예시</p>
              <p className="mt-1.5 text-[30px] font-[750]">{prediction}</p>
            </div>
          </section>
        </div>
      </Card>
    </PageContainer>
  );
}
