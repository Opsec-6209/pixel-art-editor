const PRESET_COLORS = [
  '#000000', '#FFFFFF', '#FF0000', '#00FF00',
  '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
  '#FF8800', '#8800FF', '#FFCC00', '#0088FF',
  '#888888', '#FF4444', '#44FF44', '#FF66AA',
]

export default function ColorPalette({ activeColor, onColorSelect }) {
  return (
    <div className="bg-retro-panel border-4 border-retro-text p-4">
      <h2 className="text-[8px] mb-3 text-center text-retro-text">COLORS</h2>
      <div className="grid grid-cols-4 gap-2 mb-4">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            onClick={() => onColorSelect(color)}
            className={`
              w-7 h-7 border-2 transition-all duration-75
              ${activeColor === color
                ? 'border-retro-accent scale-110 shadow-retro-sm'
                : 'border-retro-text hover:scale-105'
              }
            `}
            style={{ backgroundColor: color }}
            title={color}
          />
        ))}
      </div>
      <div className="border-t-2 border-dashed border-retro-text pt-3">
        <label className="text-[7px] text-retro-text block mb-2 text-center">
          CUSTOM
        </label>
        <input
          type="color"
          value={activeColor}
          onChange={(e) => onColorSelect(e.target.value)}
          className="w-full h-8 border-2 border-retro-text cursor-pointer bg-retro-bg"
        />
      </div>
    </div>
  )
}
