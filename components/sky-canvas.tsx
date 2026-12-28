'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  depth: number
  alpha: number
  phase: number
  twinkle: number
  color: string
}

type Meteor = { x: number; y: number; vx: number; vy: number; life: number }

const LINK_DISTANCE = 120
const POINTER_RADIUS = 230
const DAY_COLOR = '114, 64, 218'

function spread() {
  return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
}

function pick<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

function createStar(x: number, y: number, inBand: boolean): Particle {
  const bright = Math.random() < (inBand ? 0.05 : 0.09)
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    r: bright ? 1.1 + Math.random() * 1.1 : 0.3 + Math.random() * 0.7,
    depth: 0.2 + Math.random() * 0.8,
    alpha: bright ? 0.95 : 0.3 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    twinkle: 0.01 + Math.random() * 0.04,
    color: inBand
      ? pick(['255, 236, 250', '226, 214, 255', '255, 255, 255'])
      : pick(['255, 255, 255', '210, 222, 255', '236, 226, 255']),
  }
}

export function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const galaxy = document.createElement('canvas')
    const pointer = { x: -9999, y: -9999, tx: 0, ty: 0, nx: 0, ny: 0 }
    let particles: Particle[] = []
    let brightStars: Particle[] = []
    let meteor: Meteor | null = null
    let width = 0
    let height = 0
    let night = false
    let frame = 0
    let raf = 0

    const paintGalaxy = (dpr: number) => {
      galaxy.width = Math.round(width * dpr)
      galaxy.height = Math.round(height * dpr)
      const g = galaxy.getContext('2d')
      if (!g) return
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      const size = Math.max(width, height)
      const tones = ['236, 196, 255', '150, 140, 255', '255, 190, 225']
      for (let i = 0; i <= 30; i++) {
        const t = i / 30
        const x = -0.1 * width + t * 1.2 * width
        const y = height * 1.05 - t * height * 1.1
        const r = size * (0.1 + Math.sin(t * Math.PI) * 0.12)
        const tone = tones[i % tones.length]
        const gradient = g.createRadialGradient(x, y, 0, x, y, r)
        gradient.addColorStop(0, `rgba(${tone}, 0.075)`)
        gradient.addColorStop(1, `rgba(${tone}, 0)`)
        g.fillStyle = gradient
        g.fillRect(x - r, y - r, r * 2, r * 2)
      }
    }

    const drawNight = () => {
      const ox = pointer.nx * -34
      const oy = pointer.ny * -34
      ctx.drawImage(galaxy, ox * 0.5, oy * 0.5, width, height)

      for (const p of particles) {
        const x = p.x + ox * p.depth
        const y = p.y + oy * p.depth
        const a = reduceMotion ? p.alpha : p.alpha * (0.62 + 0.38 * Math.sin(frame * p.twinkle + p.phase))
        ctx.fillStyle = `rgba(${p.color}, ${a})`
        if (p.r < 0.9) {
          ctx.fillRect(x, y, p.r * 1.6, p.r * 1.6)
          continue
        }
        ctx.beginPath()
        ctx.arc(x, y, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `rgba(${p.color}, ${a * 0.12})`
        ctx.beginPath()
        ctx.arc(x, y, p.r * 4.5, 0, Math.PI * 2)
        ctx.fill()
      }

      if (pointer.x > -1000) {
        const near = brightStars
          .map((p) => ({ x: p.x + ox * p.depth, y: p.y + oy * p.depth }))
          .filter((p) => Math.hypot(p.x - pointer.x, p.y - pointer.y) < POINTER_RADIUS)
        ctx.lineWidth = 0.8
        for (let i = 0; i < near.length; i++) {
          const a = near[i]
          const toPointer = Math.hypot(a.x - pointer.x, a.y - pointer.y)
          ctx.strokeStyle = `rgba(196, 181, 253, ${(1 - toPointer / POINTER_RADIUS) * 0.45})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
          for (let j = i + 1; j < near.length; j++) {
            const b = near[j]
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            if (d > 80) continue
            ctx.strokeStyle = `rgba(226, 214, 255, ${(1 - d / 80) * 0.35})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      if (reduceMotion) return
      if (!meteor && Math.random() < 0.003) {
        meteor = {
          x: width * (0.35 + Math.random() * 0.65),
          y: Math.random() * height * 0.4,
          vx: -(7 + Math.random() * 5),
          vy: 3 + Math.random() * 2.5,
          life: 1,
        }
      }
      if (meteor) {
        const m = meteor
        m.x += m.vx
        m.y += m.vy
        m.life -= 0.013
        const tailX = m.x - m.vx * 14
        const tailY = m.y - m.vy * 14
        const tail = ctx.createLinearGradient(m.x, m.y, tailX, tailY)
        tail.addColorStop(0, `rgba(255, 255, 255, ${Math.max(m.life, 0)})`)
        tail.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.strokeStyle = tail
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(tailX, tailY)
        ctx.stroke()
        if (m.life <= 0) meteor = null
      }
    }

    const drawDay = () => {
      for (const p of particles) {
        if (reduceMotion) break
        p.x += p.vx
        p.y += p.vy
        if (p.x < -20) p.x = width + 20
        if (p.x > width + 20) p.x = -20
        if (p.y < -20) p.y = height + 20
        if (p.y > height + 20) p.y = -20
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const d = Math.hypot(dx, dy)
        if (d > 0 && d < POINTER_RADIUS) {
          const force = (1 - d / POINTER_RADIUS) * 2.2
          p.x += (dx / d) * force
          p.y += (dy / d) * force
        }
      }

      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d > LINK_DISTANCE) continue
          ctx.strokeStyle = `rgba(${DAY_COLOR}, ${(1 - d / LINK_DISTANCE) * 0.13})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
        const toPointer = Math.hypot(a.x - pointer.x, a.y - pointer.y)
        if (toPointer < POINTER_RADIUS * 1.25) {
          ctx.strokeStyle = `rgba(${DAY_COLOR}, ${(1 - toPointer / (POINTER_RADIUS * 1.25)) * 0.3})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
        }
      }

      for (const p of particles) {
        ctx.fillStyle = `rgba(${DAY_COLOR}, ${p.alpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const draw = () => {
      frame++
      pointer.nx += (pointer.tx - pointer.nx) * 0.075
      pointer.ny += (pointer.ty - pointer.ny) * 0.075
      ctx.clearRect(0, 0, width, height)
      if (night) drawNight()
      else drawDay()
    }

    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }

    const seed = () => {
      night = root.dataset.theme === 'night'
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = []
      meteor = null
      const area = width * height

      if (night) {
        const fieldCount = Math.min(520, Math.round(area / 2600))
        for (let i = 0; i < fieldCount; i++) {
          particles.push(createStar(Math.random() * width, Math.random() * height, false))
        }
        const dx = 1.2 * width
        const dy = -1.1 * height
        const length = Math.hypot(dx, dy)
        const nx = -dy / length
        const ny = dx / length
        const thickness = Math.min(width, height) * 0.17
        const bandCount = Math.min(950, Math.round(area / 1400))
        for (let i = 0; i < bandCount; i++) {
          const t = Math.random()
          const offset = spread() * thickness
          particles.push(createStar(-0.1 * width + t * dx + nx * offset, 1.05 * height + t * dy + ny * offset, true))
        }
        brightStars = particles.filter((p) => p.r >= 0.8)
        paintGalaxy(dpr)
      } else {
        const count = Math.max(28, Math.min(90, Math.round(area / 15000)))
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            r: 1 + Math.random() * 1.6,
            depth: 1,
            alpha: 0.22 + Math.random() * 0.35,
            phase: 0,
            twinkle: 0,
            color: DAY_COLOR,
          })
        }
        brightStars = []
      }
      if (reduceMotion) draw()
    }

    let lastWidth = window.innerWidth
    let lastHeight = window.innerHeight
    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        const widthChanged = window.innerWidth !== lastWidth
        const heightChanged = Math.abs(window.innerHeight - lastHeight) > 140
        if (!widthChanged && !heightChanged) return
        lastWidth = window.innerWidth
        lastHeight = window.innerHeight
        seed()
      }, 150)
    }

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      root.style.setProperty('--pointer-x', `${event.clientX}px`)
      root.style.setProperty('--pointer-y', `${event.clientY}px`)
      pointer.tx = (event.clientX / width) * 2 - 1
      pointer.ty = (event.clientY / height) * 2 - 1
    }

    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
      pointer.tx = 0
      pointer.ty = 0
      root.style.setProperty('--pointer-x', '50%')
      root.style.setProperty('--pointer-y', '50%')
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduceMotion) raf = requestAnimationFrame(loop)
    }

    const themeObserver = new MutationObserver(seed)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })

    seed()
    if (!reduceMotion) raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      themeObserver.disconnect()
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="sky" aria-hidden="true">
      <div className="ambient">
        <span />
        <span />
        <span />
      </div>
      <canvas ref={canvasRef} className="sky-canvas" />
    </div>
  )
}
