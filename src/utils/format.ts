import type { Priority } from '../types'

export const priorityMeta: Record<Priority, { label: string; dot: string; text: string }> = {
  high: { label: 'High', dot: 'bg-danger', text: 'text-danger' },
  medium: { label: 'Medium', dot: 'bg-warning', text: 'text-warning' },
  low: { label: 'Low', dot: 'bg-success', text: 'text-success' },
}
