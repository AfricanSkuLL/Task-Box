import { describe, it, expect } from 'vitest';
import { filterTodos } from '../../src/utils/filterEngine';
import { Todo, FilterState } from '../../src/types/todo';

const mockDataset: Todo[] = [
  { id: '1', title: 'Buy Groceries', status: 'pending', priority: 'low', tags: ['personal'], createdAt: '2026-07-01' },
  { id: '2', title: 'Fix Bug in Filter', status: 'in-progress', priority: 'urgent', tags: ['qa', 'bug'], dueDate: '2026-08-05', createdAt: '2026-07-02' },
  { id: '3', title: 'Write QA Report', status: 'completed', priority: 'high', tags: ['qa', 'docs'], dueDate: '2026-08-10', createdAt: '2026-07-03' },
];

const defaultFilters: FilterState = {
  searchQuery: '',
  statuses: [],
  priorities: [],
  dateRange: { start: null, end: null },
  selectedTags: [],
  tagMatchMode: 'ANY',
  sortBy: 'createdAt',
  sortOrder: 'asc',
};

describe('Complex Filter Engine - Unit Tests', () => {
  it('filters by status correctly', () => {
    const filters: FilterState = { ...defaultFilters, statuses: ['pending'] };
    const result = filterTodos(mockDataset, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('handles Tag Match Mode ALL vs ANY', () => {
    const anyFilters: FilterState = {
      ...defaultFilters,
      selectedTags: ['qa', 'bug'],
      tagMatchMode: 'ANY',
    };
    expect(filterTodos(mockDataset, anyFilters)).toHaveLength(2); // IDs 2 and 3

    const allFilters: FilterState = {
      ...defaultFilters,
      selectedTags: ['qa', 'bug'],
      tagMatchMode: 'ALL',
    };
    expect(filterTodos(mockDataset, allFilters)).toHaveLength(1); // ID 2 only
  });

  it('excludes items missing due dates when a date range filter is set', () => {
    const dateFilters: FilterState = {
      ...defaultFilters,
      dateRange: { start: '2026-08-01', end: '2026-08-30' },
    };
    const result = filterTodos(mockDataset, dateFilters);
    expect(result.map((t) => t.id)).not.toContain('1'); // ID 1 has no dueDate
  });
});