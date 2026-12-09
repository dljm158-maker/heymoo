"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageContainer, PageContent } from "@/components/site/page-container";

const HOME_TABS = ["One", "Two", "Three", "Four"];
const QUIZ_QUESTION = "Q: 타이타닉에 승객은 총 몇 명인가?";
const QUIZ_ANSWER = "A: 약 1,317명 (승무원 포함 탑승 인원 약 2,224명)";

const groupClass =
  "m-0 min-h-[560px] min-w-0 border-2 border-line px-[18px] pt-3 pb-[18px] max-[480px]:min-h-[280px]";
const legendClass = "ml-2.5 px-2.5 text-[18px] font-[650]";
const quizTextClass = "mt-3.5 mb-5 text-[22px] leading-[1.4] font-[650] [overflow-wrap:anywhere]";

export function HomeView() {
  const [answerVisible, setAnswerVisible] = useState(false);

  return (
    <PageContainer>
      <PageContent aria-label="메인 콘텐츠">
        <Tabs defaultValue={HOME_TABS[0]}>
          <TabsList
            aria-label="콘텐츠 탭"
            className="h-auto gap-2 p-0 py-4 pl-[18px] group-data-horizontal/tabs:h-auto max-[480px]:pl-0"
            variant="line"
          >
            {HOME_TABS.map((tab) => (
              <TabsTrigger
                className="h-auto flex-none rounded-none border-0 px-3 py-[7px] text-[20px] font-[650] text-[#242424] after:hidden hover:text-[#242424] data-active:text-[#242424] data-active:underline data-active:underline-offset-[6px] dark:text-foreground dark:hover:text-foreground dark:data-active:text-foreground"
                key={tab}
                value={tab}
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div
          aria-label="주요 콘텐츠 영역"
          className="min-h-[150px] border-b-2 border-line pt-10 text-[22px]"
        >
          [Full Width Container]
        </div>

        <div className="mt-4 grid grid-cols-[minmax(220px,26%)_minmax(320px,40%)] justify-center gap-8 max-[480px]:mt-7 max-[480px]:grid-cols-1 max-[480px]:gap-6">
          <fieldset className={groupClass}>
            <legend className={legendClass}>Group Name</legend>
            <p className={quizTextClass}>{QUIZ_QUESTION}</p>
            <Button
              aria-controls="home-quiz-answer"
              aria-expanded={answerVisible}
              className="h-auto min-h-[42px] rounded-none border-2 border-line bg-white px-4 text-[16px] font-[650] text-inherit hover:bg-[#f0f0f0] dark:border-line dark:bg-[#1e2030] dark:hover:bg-[#353850]"
              onClick={() => setAnswerVisible(true)}
              variant="outline"
            >
              정답 확인
            </Button>
          </fieldset>
          <fieldset className={groupClass}>
            <legend className={legendClass}>Group Name</legend>
            <div aria-live="polite" id="home-quiz-answer">
              {answerVisible && <p className={quizTextClass}>{QUIZ_ANSWER}</p>}
            </div>
          </fieldset>
        </div>
      </PageContent>
    </PageContainer>
  );
}
