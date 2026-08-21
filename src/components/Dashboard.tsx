import React, { useState, useMemo } from 'react';
import type { Todo, FilterState, Status, Priority } from '../types/todo';
import { useTheme } from '../context/ThemeContext';

interface DashboardProps {
  todos: Todo[];
  filteredTodos: Todo[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableTags: string[];
  onReset: () => void;
  onAddTodo: (newTodo: Omit<Todo, 'id' | 'createdAt'>) => void;
  onToggleStatus: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  todos,
  filteredTodos,
  filters,
  setFilters,
  availableTags,
  onReset,
  onAddTodo,
  onToggleStatus,
  onDeleteTodo,
}) => {
  const { theme, toggleTheme } = useTheme();

  // Local Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [tagInput, setTagInput] = useState('');

  // Computed Dashboard Metrics
  const metrics = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.status === 'completed').length;
    const inProgress = todos.filter((t) => t.status === 'in-progress').length;
    const urgent = todos.filter((t) => t.priority === 'urgent').length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, urgent, completionRate };
  }, [todos]);

  // Form Submission Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const tags = tagInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0);

    const newTodoPayload: Omit<Todo, 'id' | 'createdAt'> = {
      title: trimmedTitle,
      status: 'pending',
      priority,
      tags,
      ...(description.trim() ? { description: description.trim() } : {}),
      ...(dueDate ? { dueDate } : {}),
    };

    onAddTodo(newTodoPayload);

    // Reset Form Fields
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setTagInput('');
  };

  // Filter Toggle Handlers
  const toggleFilterStatus = (status: Status) => {
    setFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  };

  const toggleFilterPriority = (p: Priority) => {
    setFilters((prev) => ({
      ...prev,
      priorities: prev.priorities.includes(p)
        ? prev.priorities.filter((item) => item !== p)
        : [...prev.priorities, p],
    }));
  };

  const toggleFilterTag = (tag: string) => {
    setFilters((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tag)
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag],
    }));
  };

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header Section */}
        <header style={headerStyle}>
          <div>
            <h1 style={titleStyle}>Task Box</h1>
            <p style={{ color: 'var(--text-secondary)', margin: '0.25rem 0 0 0', fontSize: '0.875rem' }}>
              Interactive Live To-Do Application
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button onClick={toggleTheme} style={btnSecondary}>
              {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <button onClick={onReset} style={btnSecondary}>
              Reset Filters
            </button>
          </div>
        </header>

        {/* Key Performance Indicators / Metrics Bar */}
        <section style={metricsGridStyle}>
          <KpiCard title="Total Tasks" value={metrics.total} color="#38bdf8" />
          <KpiCard
            title="Completion Rate"
            value={`${metrics.completionRate}%`}
            color="#4ade80"
            subtitle={`${metrics.completed} / ${metrics.total} completed`}
          />
          <KpiCard title="In Progress" value={metrics.inProgress} color="#fbbf24" />
          <KpiCard title="Urgent Priority" value={metrics.urgent} color="#f87171" />
        </section>

        {/* Create Task Panel */}
        <section style={panelStyle}>
          <h2 style={{ fontSize: '1.125rem', marginTop: 0, marginBottom: '1rem', color: 'var(--accent-color)' }}>
            + Create New Task
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Task Title (required)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={inputStyle}
                required
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                style={inputStyle}
              >
                <option value="low">Priority: Low</option>
                <option value="medium">Priority: Medium</option>
                <option value="high">Priority: High</option>
                <option value="urgent">Priority: Urgent</option>
              </select>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={inputStyle}
              />
              <input
                type="text"
                placeholder="Tags (comma separated, e.g. work, dev)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                style={inputStyle}
              />
            </div>
            <button type="submit" style={btnPrimary}>
              Add Task To Board
            </button>
          </form>
        </section>

        {/* Filter Controls Panel */}
        <section style={panelStyle}>
          <h2 style={{ fontSize: '1.125rem', marginTop: 0, marginBottom: '1rem' }}>
            Filter & Search
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.searchQuery}
              onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
              style={inputStyle}
            />
            <div>
              <span style={labelStyle}>Status</span>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {(['pending', 'in-progress', 'completed'] as Status[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => toggleFilterStatus(st)}
                    style={chipStyle(filters.statuses.includes(st))}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span style={labelStyle}>Priority</span>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {(['low', 'medium', 'high', 'urgent'] as Priority[]).map((pr) => (
                  <button
                    key={pr}
                    type="button"
                    onClick={() => toggleFilterPriority(pr)}
                    style={chipStyle(filters.priorities.includes(pr))}
                  >
                    {pr}
                  </button>
                ))}
              </div>
            </div>
            {availableTags.length > 0 && (
              <div>
                <span style={labelStyle}>Tags</span>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {availableTags.map((tg) => (
                    <button
                      key={tg}
                      type="button"
                      onClick={() => toggleFilterTag(tg)}
                      style={chipStyle(filters.selectedTags.includes(tg))}
                    >
                      #{tg}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Task Grid Display */}
        <section>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
            Tasks ({filteredTodos.length})
          </h2>
          {filteredTodos.length === 0 ? (
            <div style={{ ...panelStyle, textAlign: 'center', color: 'var(--text-secondary)' }}>
              No tasks found. Create one above or adjust your active filters!
            </div>
          ) : (
            <div style={taskGridStyle}>
              {filteredTodos.map((todo) => (
                <article
                  key={todo.id}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    padding: '1.25rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: todo.status === 'completed' ? 0.65 : 1,
                    transition: 'opacity 0.2s ease',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <input
                          type="checkbox"
                          checked={todo.status === 'completed'}
                          onChange={() => onToggleStatus(todo.id)}
                          style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                        />
                        <h3
                          style={{
                            fontSize: '1rem',
                            fontWeight: '600',
                            margin: 0,
                            textDecoration: todo.status === 'completed' ? 'line-through' : 'none',
                          }}
                        >
                          {todo.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => onDeleteTodo(todo.id)}
                        aria-label="Delete task"
                        style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        ✕
                      </button>
                    </div>
                    {todo.description && (
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.5rem 0 1rem 0' }}>
                        {todo.description}
                      </p>
                    )}
                  </div>

                  <div>
                    {todo.tags.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                        {todo.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: '0.75rem',
                              backgroundColor: 'var(--bg-input)',
                              color: 'var(--accent-color)',
                              padding: '0.15rem 0.5rem',
                              borderRadius: '4px',
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        borderTop: '1px solid var(--border-color)',
                        paddingTop: '0.5rem',
                      }}
                    >
                      <span>Priority: <strong style={{ color: 'var(--text-primary)' }}>{todo.priority}</strong></span>
                      <span>Due: <strong style={{ color: 'var(--text-primary)' }}>{todo.dueDate || 'None'}</strong></span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

// Sub-components & Styles
const KpiCard: React.FC<{ title: string; value: string | number; color: string; subtitle?: string }> = ({
  title,
  value,
  color,
  subtitle,
}) => (
  <div
    style={{
      backgroundColor: 'var(--bg-card)',
      padding: '1.25rem',
      borderRadius: '12px',
      border: '1px solid var(--border-color)',
      borderLeft: `4px solid ${color}`,
    }}
  >
    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{title}</div>
    <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>{value}</div>
    {subtitle && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{subtitle}</div>}
  </div>
);

const containerStyle: React.CSSProperties = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  backgroundColor: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  minHeight: '100vh',
  padding: '2rem',
  transition: 'background-color 0.2s ease, color 0.2s ease',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
  flexWrap: 'wrap',
  gap: '1rem',
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.875rem',
  fontWeight: '700',
  margin: 0,
  background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const metricsGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1rem',
  marginBottom: '2rem',
};

const taskGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '1.25rem',
};

const panelStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  padding: '1.5rem',
  borderRadius: '12px',
  border: '1px solid var(--border-color)',
  marginBottom: '2rem',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.6rem 0.8rem',
  backgroundColor: 'var(--bg-input)',
  border: '1px solid var(--border-color)',
  borderRadius: '6px',
  color: 'var(--text-primary)',
  fontSize: '0.875rem',
  outline: 'none',
  boxSizing: 'border-box',
};

const btnPrimary: React.CSSProperties = {
  padding: '0.6rem 1.2rem',
  backgroundColor: 'var(--btn-primary-bg)',
  color: 'var(--btn-primary-text)',
  border: 'none',
  borderRadius: '6px',
  fontWeight: '600',
  cursor: 'pointer',
};

const btnSecondary: React.CSSProperties = {
  padding: '0.6rem 1.2rem',
  backgroundColor: 'var(--bg-card)',
  color: 'var(--accent-color)',
  border: '1px solid var(--border-color)',
  borderRadius: '8px',
  fontWeight: '600',
  cursor: 'pointer',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.75rem',
  color: 'var(--text-secondary)',
  marginBottom: '0.25rem',
};

const chipStyle = (active: boolean): React.CSSProperties => ({
  padding: '0.3rem 0.6rem',
  fontSize: '0.75rem',
  borderRadius: '6px',
  cursor: 'pointer',
  border: active ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
  backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-input)',
  color: active ? '#ffffff' : 'var(--text-secondary)',
});