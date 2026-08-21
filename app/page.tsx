"use client";

import { useState, type ReactNode } from "react";

type Step = 0 | 1 | 2 | 3;

function makeProblem() {
  const tens = Math.floor(Math.random() * 8) + 1; // 1~8 (십의 자리)
  const ones = Math.floor(Math.random() * 9) + 1; // 1~9 (일의 자리), 0은 재미없어서 제외
  const two = tens * 10 + ones;
  const one = Math.floor(Math.random() * 8) + 2; // 2~9
  return { two, one, tens, ones };
}

const STEP_LABELS = ["① 십의 자리 곱하기", "② 일의 자리 곱하기", "③ 두 수 더하기", "👑 정답 확인"];

// 중요한 수치는 항상 같은 방식(색·굵기)으로 표시해 정보의 축으로 읽히게 한다.
function Num({ children }: { children: ReactNode }) {
  return <span className="font-heading text-tomato">{children}</span>;
}

export default function Home() {
  const [problem, setProblem] = useState(makeProblem);
  const [step, setStep] = useState<Step>(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");
  const [tensResult, setTensResult] = useState<number | null>(null);
  const [onesResult, setOnesResult] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [tries, setTries] = useState(0);

  const { two, one, tens, ones } = problem;
  const answer = two * one;

  function expected() {
    if (step === 0) return tens * 10 * one;
    if (step === 1) return ones * one;
    if (step === 2) return tens * 10 * one + ones * one;
    return answer;
  }

  function checkAndAdvance() {
    const val = Number(input);
    if (input.trim() === "" || Number.isNaN(val)) return;

    if (val === expected()) {
      setFeedback("correct");
      setTries((t) => t + 1);
      setScore((s) => s + 1);
      if (step === 0) setTensResult(val);
      if (step === 1) setOnesResult(val);
      setTimeout(() => {
        setFeedback("idle");
        setInput("");
        if (step < 3) {
          setStep((s) => (s + 1) as Step);
        } else {
          nextProblem();
        }
      }, 700);
    } else {
      setFeedback("wrong");
      setTries((t) => t + 1);
    }
  }

  function nextProblem() {
    setProblem(makeProblem());
    setStep(0);
    setInput("");
    setTensResult(null);
    setOnesResult(null);
    setFeedback("idle");
  }

  function skipStep() {
    // 막혔을 때 정답을 보여주고 다음 단계로
    const val = expected();
    if (step === 0) setTensResult(val);
    if (step === 1) setOnesResult(val);
    setInput("");
    setFeedback("idle");
    if (step < 3) setStep((s) => (s + 1) as Step);
    else nextProblem();
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-background font-sans px-4 py-8 sm:py-12 relative overflow-hidden">
      {/* 세트 하늘의 배경 소품: 해와 구름, 절제된 존재감으로 */}
      <div
        className="hidden sm:block absolute top-6 right-8 w-14 h-14 rounded-full"
        style={{
          background: "var(--gold)",
          boxShadow: "0 0 0 7px rgba(255,215,0,0.25), 0 6px 0 var(--gold-dark)",
        }}
      />
      <div className="hidden sm:flex absolute top-10 left-6 items-end">
        <div className="w-10 h-10 rounded-full bg-white/90" />
        <div className="w-14 h-14 rounded-full bg-white/90 -ml-4" />
        <div className="w-9 h-9 rounded-full bg-white/90 -ml-4" />
      </div>

      <div className="w-full max-w-md flex flex-col gap-6 relative">
        <header className="text-center">
          <h1 className="font-heading text-3xl sm:text-4xl clay-title">
            공주님의 곱셈 마법 계단
          </h1>
          <p className="mt-2 text-base text-white drop-shadow-[0_2px_2px_rgba(40,20,5,0.35)]">
            두 자리 수 × 한 자리 수, 한 단계씩 사뿐사뿐!
          </p>
        </header>

        <div className="flex items-center justify-between gap-3">
          <div className="clay-chip flex-1 flex items-center justify-center gap-2 py-2 px-3 text-cocoa">
            <span>💛 맞은 문제 수</span> <Num>{score}</Num>
          </div>
          <div className="clay-chip flex-1 flex items-center justify-center gap-2 py-2 px-3 text-cocoa">
            <span>🍅 시도 횟수</span> <Num>{tries}</Num>
          </div>
        </div>

        {/* 문제 카드 */}
        <div className="clay-card p-6 flex flex-col items-center gap-6">
          <div className="flex items-center justify-center gap-4">
            <div className="clay-token w-20 h-20 flex items-center justify-center font-heading text-3xl text-cocoa">
              {two}
            </div>
            <span className="font-heading text-3xl text-cocoa">×</span>
            <div className="clay-token w-16 h-16 flex items-center justify-center font-heading text-3xl text-cocoa">
              {one}
            </div>
          </div>

          {/* 자릿수 분해 안내 */}
          <div
            className="w-full rounded-2xl p-4 text-center text-lg text-cocoa"
            style={{ border: "2px dashed var(--clay-dark)" }}
          >
            <Num>{two}</Num> = <Num>{tens * 10}</Num> + <Num>{ones}</Num>
          </div>

          {/* 진행 단계 표시 */}
          <div className="flex gap-2 w-full">
            {STEP_LABELS.map((label, i) => (
              <div
                key={label}
                className={`h-3 flex-1 rounded-full ${
                  i < step
                    ? "clay-dot-done"
                    : i === step
                    ? "clay-dot-current"
                    : "clay-dot-pending"
                }`}
              />
            ))}
          </div>
          <p className="font-heading text-tomato text-lg -mt-2">{STEP_LABELS[step]}</p>

          {/* 단계별 질문 */}
          <div className="w-full flex flex-col items-center gap-4">
            {step === 0 && (
              <div className="text-2xl sm:text-3xl text-cocoa">
                <Num>{tens * 10}</Num> × <Num>{one}</Num> = ?
              </div>
            )}
            {step === 1 && (
              <div className="text-2xl sm:text-3xl text-cocoa">
                <Num>{ones}</Num> × <Num>{one}</Num> = ?
              </div>
            )}
            {step === 2 && (
              <div className="text-2xl sm:text-3xl text-cocoa text-center">
                <Num>{tensResult}</Num> + <Num>{onesResult}</Num> = ?
              </div>
            )}
            {step === 3 && (
              <div className="text-2xl sm:text-3xl text-cocoa">
                <Num>{two}</Num> × <Num>{one}</Num> = ?
              </div>
            )}

            <input
              type="number"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") checkAndAdvance();
              }}
              placeholder="답을 입력하세요"
              className="clay-input w-40 text-center text-3xl font-heading text-cocoa py-2 placeholder:text-base placeholder:font-sans placeholder:text-clay-dark focus:outline-none"
              autoFocus
            />

            {feedback === "correct" && (
              <p className="text-gold-dark font-heading text-lg animate-bounce">
                정답이에요! 공주님 최고예요 👑✨
              </p>
            )}
            {feedback === "wrong" && (
              <p className="text-tomato font-heading text-lg">
                다시 한 번 생각해 볼까요, 공주님? 💗
              </p>
            )}

            <div className="flex gap-3 w-full">
              <button onClick={checkAndAdvance} className="clay-btn clay-btn-tomato flex-1 text-lg py-3">
                확인하기 💫
              </button>
              <button onClick={skipStep} className="clay-btn clay-btn-gold text-sm px-4">
                힌트 보기 🔮
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={nextProblem}
          className="clay-chip self-center text-sm font-heading text-cocoa px-5 py-2"
        >
          🎀 다른 문제 풀어보기
        </button>
      </div>
    </div>
  );
}
