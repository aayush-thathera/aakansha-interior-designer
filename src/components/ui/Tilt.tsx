import { useRef, type ReactNode } from 'react'

/** A photograph with physical depth: it turns a few degrees towards the pointer. Mouse only; runs only while the pointer moves over it. */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  return (
    <div className={`tilt ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const { currentTarget: el, clientX, clientY } = e
        cancelAnimationFrame(frame.current)
        frame.current = requestAnimationFrame(() => {
          const b = el.getBoundingClientRect(), x = (clientX - b.left) / b.width - 0.5, y = (clientY - b.top) / b.height - 0.5
          if (ref.current) ref.current.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateZ(14px)`
        })
      }}
      onPointerLeave={() => { cancelAnimationFrame(frame.current); if (ref.current) ref.current.style.transform = '' }}>
      <div ref={ref} className="tilt-plane h-full">{children}</div>
    </div>
  )
}
