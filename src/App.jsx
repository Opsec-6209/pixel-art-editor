import { useState, useRef } from 'react'
import PixelCanvas from './components/PixelCanvas'
import Toolbar from './components/Toolbar'
import ColorPalette from './components/ColorPalette'

const GRID_SIZE = 16

function createEmptyGrid() {
  return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null))
}

export default function App() {
  const [gridData, setGridData] = useState(createEmptyGrid)
  const [activeColor, setActiveColor] = useState('#000000')
  const [activeTool, setActiveTool] = useState('draw')
  const [showGrid, setShowGrid] = useState(true)
  const canvasRef = useRef(null)

  const handleClear = () => {
    setGridData(createEmptyGrid())
  }

  const handleDownload = () => {
    const offscreen = document.createElement('canvas')
    offscreen.width = GRID_SIZE
    offscreen.height = GRID_SIZE
    const ctx = offscreen.getContext('2d')

    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const color = gridData[row]?.[col]
        if (color) {
          ctx.fillStyle = color
          ctx.fillRect(col, row, 1, 1)
        }
      }
    }

    const link = document.createElement('a')
    link.download = 'pixel-art.png'
    link.href = offscreen.toDataURL('image/png')
    link.click()
  }

  const handleToolSelect = (tool) => {
    if (tool === 'draw' || tool === 'erase') {
      setActiveTool(tool)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 gap-4">
      <header className="text-center select-none">
        <h1 className="text-[14px] text-retro-accent mb-1">PIXEL EDITOR</h1>
        <p className="text-[6px] text-retro-text opacity-60">16 x 16</p>
      </header>

      <div className="flex gap-4 items-start flex-wrap justify-center">
        <Toolbar
          activeTool={activeTool}
          onToolSelect={handleToolSelect}
          onClear={handleClear}
          onDownload={handleDownload}
          showGrid={showGrid}
          onGridToggle={() => setShowGrid((s) => !s)}
        />

        <PixelCanvas
          gridData={gridData}
          setGridData={setGridData}
          activeColor={activeColor}
          activeTool={activeTool}
          showGrid={showGrid}
          canvasRef={canvasRef}
        />

        <ColorPalette
          activeColor={activeColor}
          onColorSelect={setActiveColor}
        />
      </div>

      <footer className="text-[6px] text-retro-text opacity-40 mt-2">
        CLICK & DRAG TO DRAW
      </footer>
    </div>
  )
}
