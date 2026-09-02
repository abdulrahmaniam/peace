import { useEffect, useRef } from 'react'

type Point = {
  x: number
  y: number
  originX: number
  originY: number
  phase: number
  speed: number
  radius: number
}

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -1000, y: -1000 }
    let points: Point[] = []
    let frame = 0
    let width = 0
    let height = 0
    let dpr = 1

    const createPoints = () => {
      const spacing = width < 700 ? 105 : 128
      const columns = Math.ceil(width / spacing) + 2
      const rows = Math.ceil(height / spacing) + 2

      points = Array.from({ length: columns * rows }, (_, index) => {
        const column = index % columns
        const row = Math.floor(index / columns)
        const offset = row % 2 === 0 ? 0 : spacing * 0.42
        const x = column * spacing - spacing + offset
        const y = row * spacing - spacing * 0.3

        return {
          x,
          y,
          originX: x,
          originY: y,
          phase: Math.random() * Math.PI * 2,
          speed: 0.16 + Math.random() * 0.24,
          radius: 0.7 + Math.random() * 1.4,
        }
      })
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      createPoints()
    }

    const movePointer = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    const clearPointer = () => {
      pointer.x = -1000
      pointer.y = -1000
    }

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height)

      const seconds = time * 0.001
      for (const point of points) {
        const driftX = reducedMotion ? 0 : Math.sin(seconds * point.speed + point.phase) * 17
        const driftY = reducedMotion ? 0 : Math.cos(seconds * point.speed * 0.75 + point.phase) * 13
        const baseX = point.originX + driftX
        const baseY = point.originY + driftY
        const dx = pointer.x - baseX
        const dy = pointer.y - baseY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const pull = distance < 230 ? (1 - distance / 230) * 16 : 0

        point.x = baseX + (distance ? (dx / distance) * pull : 0)
        point.y = baseY + (distance ? (dy / distance) * pull : 0)
      }

      for (let i = 0; i < points.length; i += 1) {
        const point = points[i]
        for (let j = i + 1; j < points.length; j += 1) {
          const other = points[j]
          const dx = point.x - other.x
          const dy = point.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance > 158) continue

          const midpointX = (point.x + other.x) / 2
          const midpointY = (point.y + other.y) / 2
          const pointerDistance = Math.hypot(pointer.x - midpointX, pointer.y - midpointY)
          const pointerLift = pointerDistance < 260 ? 0.12 : 0
          const opacity = (1 - distance / 158) * 0.085 + pointerLift
          context.strokeStyle = `rgba(67, 230, 197, ${opacity})`
          context.lineWidth = 0.65
          context.beginPath()
          context.moveTo(point.x, point.y)
          context.lineTo(other.x, other.y)
          context.stroke()
        }
      }

      for (const point of points) {
        const distance = Math.hypot(pointer.x - point.x, pointer.y - point.y)
        const opacity = distance < 220 ? 0.66 : 0.2
        context.fillStyle = `rgba(121, 241, 219, ${opacity})`
        context.beginPath()
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        context.fill()
      }

      if (!reducedMotion) frame = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', movePointer, { passive: true })
    document.documentElement.addEventListener('mouseleave', clearPointer)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', movePointer)
      document.documentElement.removeEventListener('mouseleave', clearPointer)
    }
  }, [])

  return <canvas ref={canvasRef} className="background-canvas" aria-hidden="true" />
}
