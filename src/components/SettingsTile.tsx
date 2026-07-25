import type { ReactNode } from 'react'

interface SettingsTileProps {
  label: string
  description?: string
  trailing?: ReactNode
  onClick?: () => void
  tone?: 'default' | 'danger'
}

export function SettingsTile({
  label,
  description,
  trailing,
  onClick,
  tone = 'default',
}: SettingsTileProps) {
  const Comp = onClick ? 'button' : 'div'
  return (
    <Comp
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-3 rounded-card bg-card px-4 py-3.5
        text-left shadow-soft transition-opacity ${onClick ? 'active:opacity-70' : ''}`}
    >
      <div className="flex flex-col">
        <span className={`text-[15px] font-medium ${tone === 'danger' ? 'text-danger' : 'text-ink'}`}>
          {label}
        </span>
        {description && <span className="text-[13px] text-ink-soft">{description}</span>}
      </div>
      {trailing}
    </Comp>
  )
}
