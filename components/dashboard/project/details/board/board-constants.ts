import { format, isValid } from 'date-fns'
import type { ITask } from '@/store/project.store'

export const COLUMNS = [
  {
    id: 'todo',
    title: 'To Do',
    dotClass: 'bg-orange-500',
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    dotClass: 'bg-blue-500',
  },
  {
    id: 'in_review',
    title: 'In Review',
    dotClass: 'bg-purple-500',
  },
  {
    id: 'completed',
    title: 'Completed',
    dotClass: 'bg-emerald-500',
  },
] as const

export type Status = (typeof COLUMNS)[number]['id']

export const TASK_CATEGORIES = [
  'design',
  'frontend',
  'backend',
  'api',
  'database',
  'ai_agent',
  'automation',
  'integration',
  'testing',
  'deployment',
  'documentation',
] as const

export const TASK_TYPES = [
  'feature',
  'bug',
  'improvement',
  'research',
  'maintenance',
] as const

export const TASK_PRIORITIES = [
  'lowest',
  'low',
  'medium',
  'high',
  'highest',
  'urgent',
] as const

const SPECIAL_LABELS: Record<string, string> = {
  api: 'API',
  ai_agent: 'AI Agent',
}

export function formatOptionLabel(value: string): string {
  if (!value) return '—'
  if (SPECIAL_LABELS[value]) return SPECIAL_LABELS[value]
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function formatTaskDate(
  task: ITask
): { label: string; isDue: boolean } | null {
  const raw = task.dueDate ?? task.createdAt
  if (!raw) return null
  const date = new Date(raw)
  if (!isValid(date)) return null
  return {
    label: format(date, 'MMM d'),
    isDue: Boolean(task.dueDate),
  }
}
