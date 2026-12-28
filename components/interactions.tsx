'use client'

import { useEffect, useRef } from 'react'

export function Interactions() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-shown', '')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current
    if (!ring || !dot || !label) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const enhanced = finePointer && !reduceMotion
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const current = { ...target }
    let magnet: HTMLElement | null = null
    let tilt: HTMLElement | null = null
    let raf = 0

    const release = (el: HTMLElement | null) => {
      if (el) el.style.transform = ''
    }

    const onMove = (event: PointerEvent) => {
      const el = event.target instanceof Element ? event.target : null
      if (!el) return

      const spotlight = el.closest<HTMLElement>('[data-spotlight]')
      if (spotlight) {
        const rect = spotlight.getBoundingClientRect()
        spotlight.style.setProperty('--sx', `${event.clientX - rect.left}px`)
        spotlight.style.setProperty('--sy', `${event.clientY - rect.top}px`)
      }

      if (!enhanced || event.pointerType !== 'mouse') return
      target.x = event.clientX
      target.y = event.clientY
      ring.dataset.visible = ''

      const nextMagnet = el.closest<HTMLElement>('[data-magnetic]')
      if (nextMagnet !== magnet) {
        release(magnet)
        magnet = nextMagnet
      }
      if (magnet) {
        const rect = magnet.getBoundingClientRect()
        const x = (event.clientX - (rect.left + rect.width / 2)) * 0.28
        const y = (event.clientY - (rect.top + rect.height / 2)) * 0.38
        magnet.style.transform = `translate(${x}px, ${y}px)`
      }

      const nextTilt = el.closest<HTMLElement>('[data-tilt]')
      if (nextTilt !== tilt) {
        release(tilt)
        tilt = nextTilt
      }
      if (tilt) {
        const rect = tilt.getBoundingClientRect()
        const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -7
        const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 9
        tilt.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`
      }

      const labelled = el.closest<HTMLElement>('[data-cursor-label]')
      if (labelled) {
        ring.dataset.label = ''
        label.textContent = labelled.dataset.cursorLabel ?? ''
      } else {
        delete ring.dataset.label
      }

      if (el.closest('a, button, summary, [data-cursor]')) ring.dataset.hover = ''
      else delete ring.dataset.hover
    }

    const onLeave = () => {
      delete ring.dataset.visible
      release(magnet)
      release(tilt)
      magnet = null
      tilt = null
    }

    const onDown = () => {
      ring.dataset.pressed = ''
    }
    const onUp = () => {
      delete ring.dataset.pressed
    }

    const loop = () => {
      current.x += (target.x - current.x) * 0.2
      current.y += (target.y - current.y) * 0.2
      ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    if (enhanced) {
      window.addEventListener('pointerdown', onDown)
      window.addEventListener('pointerup', onUp)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
