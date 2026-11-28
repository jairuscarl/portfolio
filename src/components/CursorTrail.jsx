import { useEffect, useRef } from 'react'
import { getTrailMode, subscribeTrail } from '../trail'

const LIFE = 650 // ms a stroke stays on screen
const INK_LIFE = 1800 // ms while the mouse button is held, so you can actually doodle
const WIDTH = 4
const BIT_LIFE = 800 // ms a binary digit stays on screen
const BIT_GAP = 9 // px the mouse travels between digits

// Two trail styles (see trail.js):
// - scribble: a hand-drawn marker line that fades out. Each point gets a little wobble and a second,
//   thinner pencil stroke is drawn slightly off the first, so it looks sketched instead of smooth.
// - binary: small 0s and 1s in random greens that drift down and fade, like leaking code.
// The canvas only redraws while something is on it; when the trail is gone the loop stops.
export default function CursorTrail() {
  const ref = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const points = []
    const bits = []
    let last = null // where the previous digit was dropped
    let raf = 0
    let inking = false
    let colors = ['#ff453a', '#ff9f0a']

    // Sized from the canvas's real on-screen box, not window.innerWidth/innerHeight: those include the
    // scrollbar, which stretched the drawing so the trail fell short near the right and bottom edges.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.lineCap = 'round' // resizing a canvas resets its drawing state
      ctx.lineJoin = 'round'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
    }

    const jitter = () => (Math.random() - 0.5) * 2.4
    const mid = (a, b, k) => [(a.x + a[k][0] + b.x + b[k][0]) / 2, (a.y + a[k][1] + b.y + b[k][1]) / 2]

    // Draws one smoothed line through the points; `k` picks which wobble offsets it uses (marker or pencil).
    const stroke = (now, k, color, width, alpha) => {
      ctx.strokeStyle = color
      for (let i = 1; i < points.length - 1; i++) {
        const p = points[i]
        const t = 1 - (now - p.time) / p.life // 1 = fresh, 0 = gone
        if (t <= 0) continue
        const [x0, y0] = mid(points[i - 1], p, k)
        const [x1, y1] = mid(p, points[i + 1], k)
        ctx.globalAlpha = alpha * t
        ctx.lineWidth = width * (0.35 + 0.65 * t)
        ctx.beginPath()
        ctx.moveTo(x0, y0)
        ctx.quadraticCurveTo(p.x + p[k][0], p.y + p[k][1], x1, y1)
        ctx.stroke()
      }
    }

    const drawBits = (now) => {
      for (const b of bits) {
        const age = now - b.time
        ctx.globalAlpha = 0.85 * (1 - age / BIT_LIFE)
        ctx.fillStyle = b.color
        ctx.font = `600 ${b.size}px 'JetBrains Mono', ui-monospace, monospace`
        ctx.fillText(b.char, b.x + b.vx * age, b.y + b.vy * age)
      }
    }

    const draw = (now) => {
      while (points.length && now - points[0].time > points[0].life) points.shift()
      while (bits.length && now - bits[0].time > BIT_LIFE) bits.shift()
      // Wipe the whole buffer in raw pixels. Clearing canvas.width × canvas.height through the scaled
      // transform missed the right and bottom edges whenever the pixel ratio was below 1 (zoomed-out
      // browser), so strokes there never faded.
      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.restore()
      if (points.length > 2) {
        stroke(now, 'marker', colors[0], WIDTH, 0.45)
        stroke(now, 'pencil', colors[1], WIDTH * 0.4, 0.35)
      }
      drawBits(now)
      raf = points.length || bits.length ? requestAnimationFrame(draw) : 0
    }

    const addBits = (x, y, now) => {
      if (!last) last = { x, y }
      const dist = Math.hypot(x - last.x, y - last.y)
      for (let d = BIT_GAP; d <= dist; d += BIT_GAP) {
        const k = d / dist
        bits.push({
          x: last.x + (x - last.x) * k + (Math.random() - 0.5) * 8,
          y: last.y + (y - last.y) * k + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.02,
          vy: 0.02 + Math.random() * 0.03, // px per ms, a slow fall
          char: Math.random() < 0.5 ? '0' : '1',
          size: 9 + Math.round(Math.random() * 3),
          color: `hsl(${105 + Math.random() * 45} ${70 + Math.random() * 30}% ${45 + Math.random() * 25}%)`,
          time: now,
        })
      }
      if (dist >= BIT_GAP) last = { x, y }
      if (bits.length > 300) bits.splice(0, bits.length - 300)
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const mode = getTrailMode()
      if (mode === 'off') return
      if (!raf) {
        // Pick up the current theme's colors at the start of each stroke.
        const css = getComputedStyle(document.documentElement)
        colors = [css.getPropertyValue('--accent').trim() || colors[0], css.getPropertyValue('--blob-2').trim() || colors[1]]
        raf = requestAnimationFrame(draw)
      }
      const now = performance.now()
      if (mode === 'binary') {
        addBits(e.clientX, e.clientY, now)
        return
      }
      const life = inking ? INK_LIFE : LIFE
      const coalesced = e.getCoalescedEvents?.() ?? []
      for (const ev of coalesced.length ? coalesced : [e]) {
        points.push({ x: ev.clientX, y: ev.clientY, time: now, life, marker: [jitter(), jitter()], pencil: [jitter() * 1.6, jitter() * 1.6] })
      }
      if (points.length > 400) points.splice(0, points.length - 400)
    }

    const onDown = (e) => { if (e.button === 0) inking = true }
    const onUp = () => { inking = false }

    // Switching style wipes whatever is on screen so the old trail doesn't linger.
    const unsubscribe = subscribeTrail(() => {
      points.length = 0
      bits.length = 0
      last = null
    })

    resize()
    // Also catches size changes that fire no window resize, like the scrollbar appearing as a page grows.
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      unsubscribe()
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return <canvas className="cursor-trail" ref={ref} aria-hidden="true" />
}
