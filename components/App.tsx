"use client";

import { useCallback, useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { STORAGE_KEY, type AppState, type Todo } from "@/lib/types";
import { generateId } from "@/lib/utils";
import PomodoroTimer from "./PomodoroTimer";
import TodoList from "./TodoList";

const initialState: AppState = {
  todos: [],
  activeTodoId: null,
};

export default function App() {
  const [state, setState, isHydrated] = useLocalStorage<AppState>(
    STORAGE_KEY,
    initialState,
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  const addTodo = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo: Todo = {
      id: generateId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    setState((prev) => ({
      ...prev,
      todos: [newTodo, ...prev.todos],
    }));
  }, [setState]);

  const deleteTodo = useCallback(
    (id: string) => {
      setState((prev) => ({
        todos: prev.todos.filter((todo) => todo.id !== id),
        activeTodoId: prev.activeTodoId === id ? null : prev.activeTodoId,
      }));
      if (editingId === id) setEditingId(null);
    },
    [setState, editingId],
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        todos: prev.todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      }));
    },
    [setState],
  );

  const updateTodo = useCallback(
    (id: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) {
        deleteTodo(id);
        return;
      }

      setState((prev) => ({
        ...prev,
        todos: prev.todos.map((todo) =>
          todo.id === id ? { ...todo, text: trimmed } : todo,
        ),
      }));
      setEditingId(null);
    },
    [setState, deleteTodo],
  );

  const setActiveTodo = useCallback(
    (id: string | null) => {
      setState((prev) => ({ ...prev, activeTodoId: id }));
    },
    [setState],
  );

  const activeTodo = state.todos.find((todo) => todo.id === state.activeTodoId);

  if (!isHydrated) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg items-center justify-center px-4">
        <p className="text-[var(--color-muted)]">載入中…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">
          極簡番茄鐘
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          專注一件事，完成一件事
        </p>
      </header>

      <div className="space-y-8">
        <PomodoroTimer
          activeTodo={activeTodo ?? null}
          onSelectTodo={setActiveTodo}
        />

        <TodoList
          todos={state.todos}
          activeTodoId={state.activeTodoId}
          editingId={editingId}
          onAdd={addTodo}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onSetActive={setActiveTodo}
          onStartEdit={setEditingId}
        />
      </div>
    </main>
  );
}
