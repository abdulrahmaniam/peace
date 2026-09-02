import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let dotX = -100
    let dotY = -100
    let ringX = -100
    let ringY = -100
    let frame = 0

    const move = (event: PointerEvent) => {
      dotX = event.clientX
      dotY = event.clientY
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        'a, button, [data-cursor]',
      )
      setActive(Boolean(target))
      setLabel(target?.dataset.cursor ?? '')
    }

    const animate = () => {
      ringX += (dotX - ringX) * 0.16
      ringY += (dotY - ringY) * 0.16
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      frame = window.requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', move, { passive: true })
    animate()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className={`cursor-ring ${active ? 'is-active' : ''}`} aria-hidden="true">
        {label && <span>{label}</span>}
      </div>
    </>
  )
}
