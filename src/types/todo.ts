export type Status = 'pending' | 'in-progress' | 'completed';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TagMatchMode = 'ANY' | 'ALL';
export type SortBy = 'createdAt' | 'dueDate' | 'priority';
export type SortOrder = 'asc' | 'desc';

export interface Todo {
  id: string;
  title: string;
  description?: string | undefined;
  status: Status;
  priority: Priority;
  createdAt: string;
  dueDate?: string | undefined;
  tags: string[];
}

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface FilterState {
  searchQuery: string;
  statuses: Status[];
  priorities: Priority[];
  dateRange: DateRange;
  selectedTags: string[];
  tagMatchMode: TagMatchMode;
  sortBy: SortBy;
  sortOrder: SortOrder;
}