import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function Input({ label, id, className = '', ...rest }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-[13px] font-medium text-ink-soft px-0.5">
        {label}
      </label>
      <input
        id={inputId}
        className={`h-12 rounded-control bg-bg px-4 text-[16px] text-ink
          border border-black/[0.06] dark:border-white/10
          placeholder:text-ink-soft/70
          focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20
          ${className}`}
        {...rest}
      />
    </div>
  )
}
