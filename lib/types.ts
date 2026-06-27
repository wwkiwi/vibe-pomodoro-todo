export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export type TimerMode = "work" | "break";

export type AppState = {
  todos: Todo[];
  activeTodoId: string | null;
};

export const STORAGE_KEY = "pomodoro-todo-state";

export const WORK_DURATION = 25 * 60;
export const BREAK_DURATION = 5 * 60;
