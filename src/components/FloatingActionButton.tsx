interface FabProps {
  onClick: () => void
  label?: string
}

export function FloatingActionButton({ onClick, label = 'Add task' }: FabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="fixed bottom-24 right-5 z-30 grid h-14 w-14 place-items-center rounded-full
        bg-accent text-white shadow-focus transition-transform duration-150
        active:scale-95"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 5V19M5 12H19"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  )
}
