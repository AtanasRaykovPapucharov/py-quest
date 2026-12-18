// Copies the Pyodide runtime into public/pyodide so Python runs from your own server.
import { cpSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
const src = join('node_modules', 'pyodide')
const dst = join('public', 'pyodide')
if (!existsSync(src)) { console.warn('pyodide not installed, skipping'); process.exit(0) }
mkdirSync(dst, { recursive: true })
for (const f of ['pyodide.mjs', 'pyodide.js', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']) {
  cpSync(join(src, f), join(dst, f))
}
console.log('Pyodide copied to public/pyodide')
