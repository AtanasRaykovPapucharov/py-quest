// Shared helpers for the interactive labs (canvas size, animation loop, pointer input, 3D projection).
import { ref, onMounted, onBeforeUnmount } from 'vue'

export const COLORS = {
  bg: '#0e1530',
  grid: 'rgba(255,255,255,0.07)',
  axis: 'rgba(255,255,255,0.28)',
  text: '#c9d3f2',
  dim: '#8692b8',
  blue: '#4b8bbe',
  yellow: '#ffd43b',
  green: '#3ddc97',
  red: '#ff5c7a',
  purple: '#b388ff',
  cyan: '#4fc3f7',
  orange: '#ffb74d'
}

export const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * A responsive canvas: keeps its pixel buffer in sync with its CSS width (height = width * ratio,
 * capped at maxH), caps devicePixelRatio at 2 and calls draw(ctx, w, h) after every resize.
 */
export function useCanvas ({ ratio = 0.62, maxH = 420, minH = 200, draw } = {}) {
  const canvas = ref(null)
  const size = { w: 0, h: 0 }
  let ro = null
  let ctx = null

  function resize () {
    const el = canvas.value
    if (!el) return
    const w = Math.max(1, el.parentElement?.clientWidth || el.clientWidth || 300)
    const h = Math.round(Math.min(maxH, Math.max(minH, w * ratio)))
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    el.style.width = w + 'px'
    el.style.height = h + 'px'
    el.width = Math.round(w * dpr)
    el.height = Math.round(h * dpr)
    ctx = el.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    size.w = w
    size.h = h
    draw?.(ctx, w, h)
  }

  onMounted(() => {
    resize()
    ro = new ResizeObserver(() => resize())
    if (canvas.value?.parentElement) ro.observe(canvas.value.parentElement)
  })
  onBeforeUnmount(() => ro?.disconnect())

  return {
    canvas,
    size,
    redraw: () => ctx && draw?.(ctx, size.w, size.h),
    ctx: () => ctx
  }
}

/**
 * requestAnimationFrame loop that only runs while the element is on screen and the tab is visible.
 * step(dt) gets the elapsed seconds (capped at 0.05 s). Returns { running, start, stop }.
 */
export function useLoop (elRef, step, { autostart = true } = {}) {
  const running = ref(false)
  let visible = false
  let raf = 0
  let last = 0
  let io = null

  function frame (t) {
    raf = 0
    if (!running.value || !visible || document.hidden) return
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016
    last = t
    step(dt)
    raf = requestAnimationFrame(frame)
  }
  function kick () {
    if (!raf && running.value && visible && !document.hidden) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  const start = () => { running.value = true; kick() }
  const stop = () => { running.value = false; if (raf) cancelAnimationFrame(raf); raf = 0 }
  const onVis = () => kick()

  onMounted(() => {
    io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
      kick()
    })
    if (elRef.value) io.observe(elRef.value)
    document.addEventListener('visibilitychange', onVis)
    if (autostart) start()
  })
  onBeforeUnmount(() => {
    stop()
    io?.disconnect()
    document.removeEventListener('visibilitychange', onVis)
  })
  return { running, start, stop }
}

/** Pointer input in CSS pixels relative to the element: down/move/up({x, y, e}). */
export function usePointer (elRef, { down, move, up, hover } = {}) {
  let active = false
  const pos = (e) => {
    const r = elRef.value.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top, e }
  }
  const onDown = (e) => {
    if (e.button > 0) return
    const p = pos(e)
    if (down?.(p) === false) return
    active = true
    elRef.value.setPointerCapture?.(e.pointerId)
    e.preventDefault()
  }
  const onMove = (e) => {
    if (active) move?.(pos(e))
    else hover?.(pos(e))
  }
  const onUp = (e) => {
    if (!active) return
    active = false
    up?.(pos(e))
  }
  onMounted(() => {
    const el = elRef.value
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
  })
  onBeforeUnmount(() => {
    const el = elRef.value
    if (!el) return
    el.removeEventListener('pointerdown', onDown)
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerup', onUp)
    el.removeEventListener('pointercancel', onUp)
  })
}

/** Minimal 3D camera: rotate around Y (yaw) then X (pitch), perspective-project to the canvas. */
export function makeCamera () {
  const cam = { yaw: 0.7, pitch: 0.45, dist: 4.2, scale: 1 }
  cam.project = (x, y, z, w, h) => {
    const cy = Math.cos(cam.yaw); const sy = Math.sin(cam.yaw)
    const cp = Math.cos(cam.pitch); const sp = Math.sin(cam.pitch)
    const x1 = x * cy - z * sy
    const z1 = x * sy + z * cy
    const y2 = y * cp - z1 * sp
    const z2 = y * sp + z1 * cp
    const f = cam.dist / (cam.dist + z2)
    const s = Math.min(w, h) * 0.36 * cam.scale
    return { x: w / 2 + x1 * f * s, y: h / 2 - y2 * f * s, z: z2, f }
  }
  return cam
}

/** Drag on the element to rotate a camera; returns a flag ref telling whether the user is dragging. */
export function useOrbitDrag (elRef, cam, onChange) {
  const dragging = ref(false)
  let px = 0
  let py = 0
  usePointer(elRef, {
    down: ({ x, y }) => { dragging.value = true; px = x; py = y },
    move: ({ x, y }) => {
      cam.yaw += (x - px) * 0.01
      cam.pitch = Math.max(-1.45, Math.min(1.45, cam.pitch + (y - py) * 0.01))
      px = x; py = y
      onChange?.()
    },
    up: () => { dragging.value = false }
  })
  return dragging
}

/** Map between world coordinates and canvas pixels for 2D plots. */
export function makeView (xmin, xmax, ymin, ymax, w, h, pad = 28) {
  const sx = (w - 2 * pad) / (xmax - xmin)
  const sy = (h - 2 * pad) / (ymax - ymin)
  return {
    X: (x) => pad + (x - xmin) * sx,
    Y: (y) => h - pad - (y - ymin) * sy,
    ix: (px) => xmin + (px - pad) / sx,
    iy: (py) => ymin + (h - pad - py) / sy,
    sx, sy, pad, xmin, xmax, ymin, ymax, w, h
  }
}

export function clear (ctx, w, h, bg = COLORS.bg) {
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)
}

export function drawAxes (ctx, v, { xStep = 1, yStep = 1, labels = true } = {}) {
  ctx.lineWidth = 1
  ctx.strokeStyle = COLORS.grid
  ctx.beginPath()
  for (let x = Math.ceil(v.xmin / xStep) * xStep; x <= v.xmax + 1e-9; x += xStep) { ctx.moveTo(v.X(x), v.Y(v.ymin)); ctx.lineTo(v.X(x), v.Y(v.ymax)) }
  for (let y = Math.ceil(v.ymin / yStep) * yStep; y <= v.ymax + 1e-9; y += yStep) { ctx.moveTo(v.X(v.xmin), v.Y(y)); ctx.lineTo(v.X(v.xmax), v.Y(y)) }
  ctx.stroke()
  ctx.strokeStyle = COLORS.axis
  ctx.beginPath()
  if (v.ymin <= 0 && v.ymax >= 0) { ctx.moveTo(v.X(v.xmin), v.Y(0)); ctx.lineTo(v.X(v.xmax), v.Y(0)) }
  if (v.xmin <= 0 && v.xmax >= 0) { ctx.moveTo(v.X(0), v.Y(v.ymin)); ctx.lineTo(v.X(0), v.Y(v.ymax)) }
  ctx.stroke()
  if (labels) {
    ctx.fillStyle = COLORS.dim
    ctx.font = '11px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const y0 = v.ymin <= 0 && v.ymax >= 0 ? v.Y(0) + 3 : v.Y(v.ymin) + 3
    for (let x = Math.ceil(v.xmin / xStep) * xStep; x <= v.xmax + 1e-9; x += xStep) if (Math.abs(x) > 1e-9) ctx.fillText(+x.toFixed(2), v.X(x), y0)
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    const x0 = v.xmin <= 0 && v.xmax >= 0 ? v.X(0) - 4 : v.X(v.xmin) - 4
    for (let y = Math.ceil(v.ymin / yStep) * yStep; y <= v.ymax + 1e-9; y += yStep) if (Math.abs(y) > 1e-9) ctx.fillText(+y.toFixed(2), x0, v.Y(y))
  }
}

export function dot (ctx, x, y, r, fill, stroke) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke() }
}

export function arrow (ctx, x1, y1, x2, y2, color, width = 2.5) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = width
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - 10 * Math.cos(a - 0.4), y2 - 10 * Math.sin(a - 0.4))
  ctx.lineTo(x2 - 10 * Math.cos(a + 0.4), y2 - 10 * Math.sin(a + 0.4))
  ctx.closePath(); ctx.fill()
}

/** Seeded random numbers (mulberry32), so a lab looks the same on every visit. */
export function rng (seed = 1) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function gauss (rand) {
  const u = Math.max(1e-12, rand())
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand())
}
