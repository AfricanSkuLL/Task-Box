import type { Todo, FilterState } from '../types/todo';

const PRIORITY_WEIGHTS: Record<string, number> = {
  low: 1,
  medium: 2,
  high: 3,
  urgent: 4,
};

export function filterTodos(todos: Todo[], filters: FilterState): Todo[] {
  return todos
    .filter((todo) => {
      // 1. Case-insensitive Text Search
      if (filters.searchQuery.trim() !== '') {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = todo.title.toLowerCase().includes(query);
        const matchesDesc = todo.description
          ? todo.description.toLowerCase().includes(query)
          : false;

        if (!matchesTitle && !matchesDesc) return false;
      }

      // 2. Status Selection
      if (filters.statuses.length > 0) {
        if (!filters.statuses.includes(todo.status)) return false;
      }

      // 3. Priority Selection
      if (filters.priorities.length > 0) {
        if (!filters.priorities.includes(todo.priority)) return false;
      }

      // 4. Date Range Boundaries
      if (filters.dateRange.start || filters.dateRange.end) {
        if (!todo.dueDate) return false;

        const taskDate = new Date(todo.dueDate).getTime();

        if (filters.dateRange.start) {
          const startDate = new Date(filters.dateRange.start).getTime();
          if (taskDate < startDate) return false;
        }

        if (filters.dateRange.end) {
          const endDate = new Date(filters.dateRange.end).getTime();
          if (taskDate > endDate) return false;
        }
      }

      // 5. Dynamic Tag Matching
      if (filters.selectedTags.length > 0) {
        if (filters.tagMatchMode === 'ALL') {
          const hasAllTags = filters.selectedTags.every((tag) =>
            todo.tags.includes(tag)
          );
          if (!hasAllTags) return false;
        } else {
          const hasAnyTag = filters.selectedTags.some((tag) =>
            todo.tags.includes(tag)
          );
          if (!hasAnyTag) return false;
        }
      }

      return true;
    })
    .sort((a, b) => {
      // 6. Multi-attribute Sorting Engine
      let comparison = 0;

      if (filters.sortBy === 'priority') {
        const weightA = PRIORITY_WEIGHTS[a.priority] || 0;
        const weightB = PRIORITY_WEIGHTS[b.priority] || 0;
        comparison = weightA - weightB;
      } else if (filters.sortBy === 'dueDate') {
        const timeA = a.dueDate ? new Date(a.dueDate).getTime() : 0;
        const timeB = b.dueDate ? new Date(b.dueDate).getTime() : 0;
        comparison = timeA - timeB;
      } else {
        // Default: createdAt
        const timeA = new Date(a.createdAt).getTime();
        const timeB = new Date(b.createdAt).getTime();
        comparison = timeA - timeB;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });
}