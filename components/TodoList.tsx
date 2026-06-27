"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import type { Todo } from "@/lib/types";

type Props = {
  todos: Todo[];
  activeTodoId: string | null;
  editingId: string | null;
  onAdd: (text: string) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onSetActive: (id: string | null) => void;
  onStartEdit: (id: string | null) => void;
};

export default function TodoList({
  todos,
  activeTodoId,
  editingId,
  onAdd,
  onDelete,
  onToggle,
  onUpdate,
  onSetActive,
  onStartEdit,
}: Props) {
  const [input, setInput] = useState("");
  const [editText, setEditText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd(input);
    setInput("");
  };

  const startEditing = (todo: Todo) => {
    onStartEdit(todo.id);
    setEditText(todo.text);
  };

  const commitEdit = (id: string) => {
    onUpdate(id, editText);
  };

  const handleEditKeyDown = (e: KeyboardEvent, id: string) => {
    if (e.key === "Enter") commitEdit(id);
    if (e.key === "Escape") onStartEdit(null);
  };

  const pendingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">待辦清單</h2>
        <span className="text-xs text-[var(--color-muted)]">
          {pendingCount} 待完成 · {completedCount} 已完成
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mb-5 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="新增待辦事項…"
          className="flex-1 rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-[var(--color-muted)] focus:border-[var(--color-tomato)]"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="rounded-xl bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
        >
          新增
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="py-8 text-center text-sm text-[var(--color-muted)]">
          還沒有待辦事項，新增一個開始吧
        </p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => {
            const isEditing = editingId === todo.id;
            const isActive = activeTodoId === todo.id;

            return (
              <li
                key={todo.id}
                className={`group flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-colors ${
                  isActive
                    ? "border-[var(--color-tomato)] bg-red-50/50"
                    : "border-transparent hover:border-[var(--color-border)] hover:bg-gray-50/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggle(todo.id)}
                  aria-label={todo.completed ? "標記為未完成" : "標記為完成"}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    todo.completed
                      ? "border-[var(--color-leaf)] bg-[var(--color-leaf)] text-white"
                      : "border-[var(--color-border)] hover:border-[var(--color-leaf)]"
                  }`}
                >
                  {todo.completed && (
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>

                {isEditing ? (
                  <input
                    autoFocus
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={() => commitEdit(todo.id)}
                    onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
                    className="flex-1 rounded-lg border border-[var(--color-tomato)] px-2 py-1 text-sm outline-none"
                  />
                ) : (
                  <span
                    onDoubleClick={() => startEditing(todo)}
                    className={`flex-1 cursor-default text-sm ${
                      todo.completed
                        ? "text-[var(--color-muted)] line-through"
                        : "text-[var(--color-ink)]"
                    }`}
                  >
                    {todo.text}
                  </span>
                )}

                <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  {!todo.completed && !isActive && (
                    <button
                      type="button"
                      onClick={() => onSetActive(todo.id)}
                      title="設為番茄鐘焦點"
                      className="rounded-lg px-2 py-1 text-xs text-[var(--color-tomato)] hover:bg-red-50"
                    >
                      專注
                    </button>
                  )}
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => startEditing(todo)}
                      title="編輯"
                      className="rounded-lg px-2 py-1 text-xs text-[var(--color-muted)] hover:bg-gray-100"
                    >
                      編輯
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDelete(todo.id)}
                    title="刪除"
                    className="rounded-lg px-2 py-1 text-xs text-red-400 hover:bg-red-50 hover:text-red-600"
                  >
                    刪除
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
