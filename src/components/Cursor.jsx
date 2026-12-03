import { useEffect, useRef } from 'react'
import './Cursor.css'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pointer = useRef({ x: -100, y: -100, ringX: -100, ringY: -100 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    if (!finePointer.matches) return undefined
    const onMove = event => {
      pointer.current.x = event.clientX
      pointer.current.y = event.clientY
      document.body.classList.add('cursor-ready')
      if (dotRef.current) dotRef.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
    }
    const onOver = event => {
      if (event.target.closest('a,button,input,textarea,[role="button"]')) document.body.classList.add('cursor-hover')
    }
    const onOut = event => {
      if (event.target.closest('a,button,input,textarea,[role="button"]')) document.body.classList.remove('cursor-hover')
    }
    let frame
    const follow = () => {
      const p = pointer.current
      p.ringX += (p.x - p.ringX) * .13
      p.ringY += (p.y - p.ringY) * .13
      if (ringRef.current) ringRef.current.style.transform = `translate(${p.ringX}px, ${p.ringY}px)`
      frame = requestAnimationFrame(follow)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerout', onOut)
    frame = requestAnimationFrame(follow)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      cancelAnimationFrame(frame)
      document.body.classList.remove('cursor-ready', 'cursor-hover')
    }
  }, [])

  return <><span className="cursor-dot" ref={dotRef} aria-hidden="true"/><span className="cursor-ring" ref={ringRef} aria-hidden="true"/></>
}
