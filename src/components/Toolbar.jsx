import RetroButton from './RetroButton'

export default function Toolbar({
  activeTool,
  onToolSelect,
  onClear,
  onDownload,
  showGrid,
  onGridToggle,
}) {
  return (
    <div className="bg-retro-panel border-4 border-retro-text p-4 flex flex-col gap-3">
      <h2 className="text-[8px] mb-1 text-center text-retro-text">TOOLS</h2>

      <RetroButton active={activeTool === 'draw'} onClick={() => onToolSelect('draw')}>
        PENCIL
      </RetroButton>

      <RetroButton active={activeTool === 'erase'} onClick={() => onToolSelect('erase')}>
        ERASER
      </RetroButton>

      <div className="border-t-2 border-dashed border-retro-text pt-3 flex flex-col gap-3">
        <RetroButton onClick={onClear} className="text-[7px]">
          CLEAR
        </RetroButton>

        <RetroButton onClick={onDownload} className="text-[7px]">
          SAVE PNG
        </RetroButton>

        <label className="flex items-center gap-2 cursor-pointer select-none text-[7px] text-retro-text">
          <div
            onClick={onGridToggle}
            className={`
              w-6 h-6 border-2 flex items-center justify-center text-[10px] transition-all
              ${showGrid
                ? 'border-retro-accent text-retro-accent bg-retro-bg'
                : 'border-retro-text text-retro-text'
              }
            `}
          >
            {showGrid ? 'X' : ''}
          </div>
          GRID
        </label>
      </div>
    </div>
  )
}
