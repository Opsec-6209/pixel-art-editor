import { useRef, useEffect, useCallback } from 'react'

const PIXEL_SIZE = 20
const GRID_SIZE = 16
const CANVAS_SIZE = PIXEL_SIZE * GRID_SIZE

export default function PixelCanvas({
  gridData,
  setGridData,
  activeColor,
  activeTool,
  showGrid,
  canvasRef,
}) {
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const color = gridData[row]?.[col]
        if (color) {
          ctx.fillStyle = color
          ctx.fillRect(col * PIXEL_SIZE, row * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE)
        }
      }
    }

    if (showGrid) {
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'
      ctx.lineWidth = 1
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath()
        ctx.moveTo(i * PIXEL_SIZE, 0)
        ctx.lineTo(i * PIXEL_SIZE, CANVAS_SIZE)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, i * PIXEL_SIZE)
        ctx.lineTo(CANVAS_SIZE, i * PIXEL_SIZE)
        ctx.stroke()
      }
    }
  }, [gridData, showGrid, canvasRef])

  useEffect(() => {
    renderCanvas()
  }, [renderCanvas])

  const getCell = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const scaleX = CANVAS_SIZE / rect.width
    const scaleY = CANVAS_SIZE / rect.height
    const x = (e.clientX - rect.left) * scaleX
    const y = (e.clientY - rect.top) * scaleY
    const col = Math.floor(x / PIXEL_SIZE)
    const row = Math.floor(y / PIXEL_SIZE)
    if (col < 0 || col >= GRID_SIZE || row < 0 || row >= GRID_SIZE) return null
    return { row, col }
  }

  const paintCell = useCallback(
    (row, col) => {
      setGridData((prev) => {
        const next = prev.map((r) => [...r])
        next[row][col] = activeTool === 'erase' ? null : activeColor
        return next
      })
    },
    [setGridData, activeColor, activeTool],
  )

  const handleMouseDown = useCallback(
    (e) => {
      const cell = getCell(e)
      if (cell) paintCell(cell.row, cell.col)
    },
    [paintCell, canvasRef],
  )

  const handleMouseMove = useCallback(
    (e) => {
      if (e.buttons !== 1) return
      const cell = getCell(e)
      if (cell) paintCell(cell.row, cell.col)
    },
    [paintCell, canvasRef],
  )

  return (
    <div className="bg-[#111] border-4 border-retro-text p-3 scanlines inline-block">
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        className="pixelated block cursor-crosshair"
        style={{ width: CANVAS_SIZE, height: CANVAS_SIZE }}
      />
    </div>
  )
}
