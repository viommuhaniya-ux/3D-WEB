import { useRef, useState, useCallback, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  strength?: number
  className?: string
}

/**
 * Wraps any element with a magnetic pull-toward-cursor effect on hover.
 * Disabled on touch devices automatically.
 */
export default function MagneticButton({ children, strength = 0.35, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouch) return
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      setPos({
        x: (e.clientX - cx) * strength,
        y: (e.clientY - cy) * strength,
      })
    },
    [strength, isTouch]
  )

  const onMouseLeave = useCallback(() => {
    setPos({ x: 0, y: 0 })
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={className}
      style={{
        display: 'inline-block',
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: pos.x === 0 && pos.y === 0
          ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.15s ease-out',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  )
}
