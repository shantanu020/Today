interface EmptyStateProps {
  title: string
  hint: string
}

export function EmptyState({ title, hint }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 py-14 text-center">
      <div className="mb-1 h-12 w-12 rounded-full bg-accent-soft" aria-hidden="true" />
      <p className="text-[16px] font-medium text-ink">{title}</p>
      <p className="max-w-[240px] text-[14px] text-ink-soft">{hint}</p>
    </div>
  )
}
