export default function RetroButton({ children, onClick, active = false, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-2 text-[8px] leading-relaxed font-pixel
        border-4 transition-all duration-75 select-none
        ${active
          ? 'border-retro-accent text-retro-accent bg-retro-panel translate-x-[2px] translate-y-[2px] shadow-none'
          : 'border-retro-text text-retro-text bg-retro-bg shadow-retro-sm hover:border-retro-accent active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
        }
        ${className}
      `}
    >
      {children}
    </button>
  )
}
