import { useState, useMemo, useEffect } from 'react';
import type { Todo, FilterState } from './types/todo';
import { loadTodos, saveTodos } from './utils/storage';
import { filterTodos } from './utils/filterEngine';
import { Dashboard } from './components/Dashboard';

const initialFilterState: FilterState = {
  searchQuery: '',
  statuses: [],
  priorities: [],
  dateRange: { start: null, end: null },
  selectedTags: [],
  tagMatchMode: 'ANY',
  sortBy: 'createdAt',
  sortOrder: 'asc',
};

export function App() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [filters, setFilters] = useState<FilterState>(initialFilterState);

  // Sync tasks to local storage whenever todos change
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  // Handler: Add New Todo
  const handleAddTodo = (newTodoData: Omit<Todo, 'id' | 'createdAt'>) => {
    const newTodo: Todo = {
      ...newTodoData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  // Handler: Toggle Task Completion Status
  const handleToggleStatus = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus = t.status === 'completed' ? 'pending' : 'completed';
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  // Handler: Delete Todo
  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    todos.forEach((todo) => todo.tags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  }, [todos]);

  const filteredTodos = useMemo(() => filterTodos(todos, filters), [todos, filters]);

  return (
    <Dashboard
      todos={todos}
      filteredTodos={filteredTodos}
      filters={filters}
      setFilters={setFilters}
      availableTags={availableTags}
      onReset={() => setFilters(initialFilterState)}
      onAddTodo={handleAddTodo}
      onToggleStatus={handleToggleStatus}
      onDeleteTodo={handleDeleteTodo}
    />
  );
}

export default App;