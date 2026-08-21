import React from 'react';
import type { FilterState, Status, Priority } from '../types/todo';

interface FilterPanelProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableTags: string[];
  onReset: () => void;
}

const STATUSES: Status[] = ['pending', 'in-progress', 'completed'];
const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilters,
  availableTags,
  onReset,
}) => {
  const toggleStatus = (status: Status) => {
    setFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  };

  const togglePriority = (priority: Priority) => {
    setFilters((prev) => ({
      ...prev,
      priorities: prev.priorities.includes(priority)
        ? prev.priorities.filter((p) => p !== priority)
        : [...prev.priorities, priority],
    }));
  };

  const toggleTag = (tag: string) => {
    setFilters((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tag)
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag],
    }));
  };

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Filter Tasks</h3>
      
      {/* Search Input */}
      <div>
        <label>Search: </label>
        <input
          type="text"
          placeholder="Search by title or description..."
          value={filters.searchQuery}
          onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
        />
      </div>

      {/* Status Checkboxes */}
      <div style={{ marginTop: '0.5rem' }}>
        <strong>Status: </strong>
        {STATUSES.map((status) => (
          <label key={status} style={{ marginRight: '0.5rem' }}>
            <input
              type="checkbox"
              checked={filters.statuses.includes(status)}
              onChange={() => toggleStatus(status)}
            />
            {status}
          </label>
        ))}
      </div>

      {/* Priority Checkboxes */}
      <div style={{ marginTop: '0.5rem' }}>
        <strong>Priority: </strong>
        {PRIORITIES.map((priority) => (
          <label key={priority} style={{ marginRight: '0.5rem' }}>
            <input
              type="checkbox"
              checked={filters.priorities.includes(priority)}
              onChange={() => togglePriority(priority)}
            />
            {priority}
          </label>
        ))}
      </div>

      {/* Date Range Inputs */}
      <div style={{ marginTop: '0.5rem' }}>
        <strong>Due Date Range: </strong>
        <input
          type="date"
          value={filters.dateRange.start || ''}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              dateRange: { ...prev.dateRange, start: e.target.value || null },
            }))
          }
        />
        <span> to </span>
        <input
          type="date"
          value={filters.dateRange.end || ''}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              dateRange: { ...prev.dateRange, end: e.target.value || null },
            }))
          }
        />
      </div>

      {/* Tags & Match Mode */}
      <div style={{ marginTop: '0.5rem' }}>
        <strong>Tags: </strong>
        {availableTags.map((tag) => (
          <label key={tag} style={{ marginRight: '0.5rem' }}>
            <input
              type="checkbox"
              checked={filters.selectedTags.includes(tag)}
              onChange={() => toggleTag(tag)}
            />
            #{tag}
          </label>
        ))}
        <select
          value={filters.tagMatchMode}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, tagMatchMode: e.target.value as 'ANY' | 'ALL' }))
          }
        >
          <option value="ANY">Match ANY Tag</option>
          <option value="ALL">Match ALL Tags</option>
        </select>
      </div>

      {/* Sorting */}
      <div style={{ marginTop: '0.5rem' }}>
        <strong>Sort By: </strong>
        <select
          value={filters.sortBy}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              sortBy: e.target.value as FilterState['sortBy'],
            }))
          }
        >
          <option value="createdAt">Created Date</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority Level</option>
        </select>
        <button
          onClick={() =>
            setFilters((prev) => ({
              ...prev,
              sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc',
            }))
          }
        >
          {filters.sortOrder === 'asc' ? '▲ Asc' : '▼ Desc'}
        </button>
      </div>

      <button style={{ marginTop: '1rem' }} onClick={onReset}>
        Reset Filters
      </button>
    </div>
  );
};