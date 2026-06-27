"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BREAK_DURATION,
  type TimerMode,
  type Todo,
  WORK_DURATION,
} from "@/lib/types";
import { formatTime } from "@/lib/utils";

type Props = {
  activeTodo: Todo | null;
  onSelectTodo: (id: string | null) => void;
};

export default function PomodoroTimer({ activeTodo, onSelectTodo }: Props) {
  const [mode, setMode] = useState<TimerMode>("work");
  const [secondsLeft, setSecondsLeft] = useState(WORK_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const duration = mode === "work" ? WORK_DURATION : BREAK_DURATION;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const resetTimer = useCallback(
    (nextMode: TimerMode = mode) => {
      clearTimer();
      setIsRunning(false);
      setMode(nextMode);
      setSecondsLeft(nextMode === "work" ? WORK_DURATION : BREAK_DURATION);
    },
    [clearTimer, mode],
  );

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setIsRunning(false);

          if (mode === "work") {
            setMode("break");
            return BREAK_DURATION;
          }

          setMode("work");
          return WORK_DURATION;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [isRunning, mode, clearTimer]);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  const progress = ((duration - secondsLeft) / duration) * 100;
  const isWork = mode === "work";

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            isWork
              ? "bg-red-50 text-[var(--color-tomato)]"
              : "bg-green-50 text-[var(--color-leaf)]"
          }`}
        >
          {isWork ? "專注時間" : "休息時間"}
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => resetTimer("work")}
            className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
              isWork
                ? "bg-[var(--color-tomato)] text-white"
                : "text-[var(--color-muted)] hover:bg-gray-50"
            }`}
          >
            25 分
          </button>
          <button
            type="button"
            onClick={() => resetTimer("break")}
            className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
              !isWork
                ? "bg-[var(--color-leaf)] text-white"
                : "text-[var(--color-muted)] hover:bg-gray-50"
            }`}
          >
            5 分
          </button>
        </div>
      </div>

      <div className="relative mx-auto mb-6 flex h-48 w-48 items-center justify-center">
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={isWork ? "var(--color-tomato)" : "var(--color-leaf)"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div
          className={`text-center ${isRunning ? "timer-ring-active" : ""}`}
        >
          <p className="text-4xl font-bold tabular-nums tracking-wider">
            {formatTime(secondsLeft)}
          </p>
        </div>
      </div>

      {activeTodo && (
        <p className="mb-4 truncate text-center text-sm text-[var(--color-muted)]">
          正在專注：<span className="font-medium text-[var(--color-ink)]">{activeTodo.text}</span>
        </p>
      )}

      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsRunning((prev) => !prev)}
          className={`rounded-xl px-8 py-2.5 text-sm font-medium text-white transition-colors ${
            isWork
              ? "bg-[var(--color-tomato)] hover:bg-[var(--color-tomato-dark)]"
              : "bg-[var(--color-leaf)] hover:bg-[var(--color-leaf-dark)]"
          }`}
        >
          {isRunning ? "暫停" : "開始"}
        </button>
        <button
          type="button"
          onClick={() => resetTimer(mode)}
          className="rounded-xl border border-[var(--color-border)] px-6 py-2.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:bg-gray-50"
        >
          重置
        </button>
      </div>

      {activeTodo && (
        <button
          type="button"
          onClick={() => onSelectTodo(null)}
          className="mt-3 w-full text-center text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        >
          取消關聯待辦
        </button>
      )}
    </section>
  );
}
