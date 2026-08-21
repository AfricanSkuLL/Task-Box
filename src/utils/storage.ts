import type { Todo } from '../types/todo';
import { generateMockTodos } from './mockDataGenerator';

const STORAGE_KEY = 'qa_todo_app_tasks';

export function loadTodos(): Todo[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    const initialData = generateMockTodos();
    saveTodos(initialData);
    return initialData;
  }
  try {
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to parse storage, resetting to defaults', err);
    const fallback = generateMockTodos();
    saveTodos(fallback);
    return fallback;
  }
}

export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}