// Small sound effects (WebAudio, no files) and confetti.
let ctx = null

const SOUNDS = {
  correct: [[660, 0.08], [880, 0.12]],
  wrong: [[220, 0.15], [180, 0.2]],
  win: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.25]],
  levelup: [[392, 0.1], [523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.35]],
  achievement: [[880, 0.08], [1175, 0.18]],
  tick: [[1200, 0.03]]
}

// a short buzz on phones that support it (Android; iOS ignores it)
const BUZZ = { wrong: [40, 50, 40], correct: 15, win: [30, 40, 60] }

export function playSound (enabled, name) {
  if (!enabled) return
  try { if (BUZZ[name] && navigator.vibrate && matchMedia('(pointer: coarse)').matches) navigator.vibrate(BUZZ[name]) } catch (e) { /* ignore */ }
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    let t = ctx.currentTime
    for (const [freq, dur] of SOUNDS[name] || []) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = name === 'wrong' ? 'sawtooth' : 'triangle'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + dur + 0.02)
      t += dur * 0.9
    }
  } catch (e) { /* audio not available */ }
}

export function confetti (count = 120) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const colors = ['#ffd43b', '#4b8bbe', '#3ddc97', '#b388ff', '#ff7eb6', '#4fc3f7']
  const layer = document.createElement('div')
  layer.className = 'confetti-layer'
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i')
    p.style.left = Math.random() * 100 + 'vw'
    p.style.background = colors[i % colors.length]
    p.style.animationDelay = Math.random() * 0.6 + 's'
    p.style.animationDuration = 1.8 + Math.random() * 1.6 + 's'
    p.style.setProperty('--drift', (Math.random() * 2 - 1) * 30 + 'vw')
    p.style.setProperty('--spin', Math.random() * 1080 + 'deg')
    layer.appendChild(p)
  }
  document.body.appendChild(layer)
  setTimeout(() => layer.remove(), 4200)
}
