import type { Todo } from '../types/todo';

export function generateMockTodos(): Todo[] {
  return [
    {
      id: '1',
      title: 'Fix critical login authentication bug',
      description: 'Users reporting intermittent 500 errors during OAuth callback handling.',
      status: 'in-progress',
      priority: 'urgent',
      createdAt: '2026-08-01T10:00:00.000Z',
      dueDate: '2026-08-25',
      tags: ['bug', 'auth', 'backend'],
    },
    {
      id: '2',
      title: 'Implement dark mode toggle',
      description: 'Add CSS variables and React context state for theme switching.',
      status: 'pending',
      priority: 'medium',
      createdAt: '2026-08-05T14:30:00.000Z',
      dueDate: '2026-08-28',
      tags: ['ui', 'feature'],
    },
    {
      id: '3',
      title: 'Set up Playwright E2E test suite',
      description: 'Configure automated browser tests targeting filter panel interactions.',
      status: 'completed',
      priority: 'high',
      createdAt: '2026-08-10T09:15:00.000Z',
      dueDate: '2026-08-15',
      tags: ['testing', 'automation'],
    },
  ];
}