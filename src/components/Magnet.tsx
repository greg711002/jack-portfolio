import { useEffect, useRef, useState, type ReactNode } from 'react'

interface MagnetProps {
  children: ReactNode
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  className?: string
}

export default function Magnet({
  children,
  padding = 100,
  strength = 2,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isActive, setIsActive] = useState(false)
  const [transform, setTransform] = useState('translate3d(0px, 0px, 0)')

  useEffect(() => {
    let active = false

    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const distX = e.clientX - centerX
      const distY = e.clientY - centerY
      // activate when the cursor is within `padding` of the element's edge
      const nearX = Math.abs(distX) < rect.width / 2 + padding
      const nearY = Math.abs(distY) < rect.height / 2 + padding

      if (nearX && nearY) {
        if (!active) {
          active = true
          setIsActive(true)
        }
        const x = distX / strength
        const y = distY / strength
        setTransform(`translate3d(${x}px, ${y}px, 0)`)
      } else if (active) {
        active = false
        setIsActive(false)
        setTransform('translate3d(0px, 0px, 0)')
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [padding, strength])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform,
        transition: isActive ? activeTransition : inactiveTransition,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  )
}