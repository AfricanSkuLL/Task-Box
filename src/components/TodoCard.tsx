import React from 'react';
import type { Todo } from '../types/todo';

interface TodoCardProps {
  todo: Todo;
}

export const TodoCard: React.FC<TodoCardProps> = ({ todo }) => {
  return (
    <div
      data-testid="todo-card"
      style={{
        border: '1px solid #ddd',
        padding: '0.75rem',
        margin: '0.5rem 0',
        borderRadius: '6px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h4 style={{ margin: 0 }}>{todo.title}</h4>
        <span>[{todo.priority.toUpperCase()}]</span>
      </div>
      {todo.description && <p style={{ margin: '0.25rem 0' }}>{todo.description}</p>}
      <div style={{ fontSize: '0.85rem', color: '#555' }}>
        <span>Status: {todo.status}</span> |{' '}
        <span>Due: {todo.dueDate || 'No due date'}</span>
      </div>
      <div>
        {todo.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: '0.75rem',
              background: '#eee',
              marginRight: '0.25rem',
              padding: '2px 6px',
              borderRadius: '4px',
            }}
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};