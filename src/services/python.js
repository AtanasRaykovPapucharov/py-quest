// Main-thread client for the Pyodide worker (public/py-worker.mjs).
// Each run gets a time limit; an endless loop is stopped by restarting the worker.
import { reactive } from 'vue'
import { i18n } from '@/boot/i18n'

const t = (...a) => i18n.global.t(...a)

export const pyState = reactive({
  status: 'idle', // idle | loading | ready | running | error
  message: '',
  version: ''
})

let worker = null
let readyPromise = null
let current = null // { id, resolve, onOut, timer }
let seq = 0

function workerUrl () {
  return new URL('py-worker.mjs', document.baseURI).href
}

function spawn () {
  pyState.status = 'loading'
  pyState.message = t('py.loadingMsg')
  worker = new Worker(workerUrl(), { type: 'module' })
  readyPromise = new Promise((resolve, reject) => {
    worker.onmessage = (ev) => {
      const m = ev.data
      if (m.type === 'ready') {
        pyState.status = 'ready'
        pyState.version = m.version
        pyState.message = ''
        resolve()
      } else if (m.type === 'fatal') {
        pyState.status = 'error'
        pyState.message = t('py.loadFailed', { msg: m.text })
        reject(new Error(m.text))
        if (current) finish({ ok: false, error: pyState.message, errorType: 'LoadError', tests: [], images: [] })
      } else if (m.type === 'status') {
        pyState.message = m.text
        current?.onOut?.({ kind: 'status', text: m.text + '\n' })
      } else if (m.type === 'started') {
        pyState.message = ''
        if (current) armTimer(current)
      } else if (m.type === 'out' || m.type === 'err') {
        current?.onOut?.({ kind: m.type, text: m.text })
      } else if (m.type === 'done') {
        if (current && current.id === m.id) finish(m.result)
      }
    }
    worker.onerror = (e) => {
      pyState.status = 'error'
      pyState.message = t('py.envError', { msg: e.message || t('py.unknown') })
      reject(e)
    }
  })
  readyPromise.catch(() => {})
}

function armTimer (job) {
  clearTimeout(job.timer)
  job.timer = setTimeout(() => {
    restart()
    finish({
      ok: false,
      errorType: 'TimeoutError',
      error: t('py.timeout', { s: job.timeout / 1000 }),
      tests: [],
      images: []
    })
  }, job.timeout)
}

function finish (result) {
  const job = current
  if (!job) return
  clearTimeout(job.timer)
  current = null
  if (pyState.status === 'running') pyState.status = 'ready'
  job.resolve(result)
}

function restart () {
  if (worker) worker.terminate()
  worker = null
  spawn()
}

/** Start loading Python in the background (call early so the first run is fast). */
export function warmUp () {
  if (!worker) spawn()
  return readyPromise
}

/**
 * Run Python code.
 * @param {string} code
 * @param {{tests?: {name:string, code:string}[], stdin?: string, timeout?: number, onOut?: Function}} opts
 */
export function runPython (code, opts = {}) {
  if (!worker) spawn()
  if (current) stop()
  const id = ++seq
  return new Promise((resolve) => {
    current = { id, resolve, onOut: opts.onOut, timeout: opts.timeout || 12000, timer: null }
    pyState.status = 'running'
    worker.postMessage({ id, code, tests: opts.tests || [], stdin: opts.stdin || '', lang: i18n.global.locale.value })
  })
}

/** Stop the running program (restarts the interpreter). */
export function stop () {
  if (!current) return
  restart()
  finish({ ok: false, errorType: 'Stopped', error: t('py.stopped'), tests: [], images: [] })
}
