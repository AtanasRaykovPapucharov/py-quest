// PyQuest — Python runner (Web Worker, runs Pyodide off the main thread)
import { loadPyodide } from './pyodide/pyodide.mjs'

const PYODIDE_VERSION = '314.0.8'
// Core runtime is self-hosted (public/pyodide). Extra packages (numpy, pandas, matplotlib…)
// are downloaded on demand from the official Pyodide CDN.
const PACKAGE_CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`

let py = null
let harness = null

const HARNESS = String.raw`
import sys, io, json, base64, builtins, traceback, os
os.environ.setdefault('MPLBACKEND', 'agg')

class _Tee(io.TextIOBase):
    def __init__(self, real):
        self.real = real
        self.buf = io.StringIO()
    def write(self, s):
        self.buf.write(s)
        return self.real.write(s)
    def flush(self):
        return self.real.flush()

_MSG = {
    'bg': {'file': '<твоят код>', 'test': '<тест>', 'tb': 'Traceback (последни извиквания):', 'line': '  {fn}, ред {ln}, в {name}',
           'eof': 'input() чака вход, но полето „Вход“ е празно', 'stopped': 'Кодът спря с грешка преди тестовете.',
           'wrong': 'Резултатът не е очакваният.', 'plot': '[графика]'},
    'en': {'file': '<your code>', 'test': '<test>', 'tb': 'Traceback (most recent call last):', 'line': '  {fn}, line {ln}, in {name}',
           'eof': 'input() is waiting, but the “Input” box is empty', 'stopped': 'The code stopped with an error before the tests.',
           'wrong': 'The result is not what was expected.', 'plot': '[plot]'},
}
_M = _MSG['bg']

def _fmt_exc(e):
    tb = e.__traceback__
    # skip harness frames: keep only frames from the learner's code
    frames = []
    while tb is not None:
        if tb.tb_frame.f_code.co_filename in (_M['file'], _M['test']):
            frames.append(tb)
        tb = tb.tb_next
    lines = []
    if frames:
        lines.append(_M['tb'])
        for f in frames:
            fn = f.tb_frame.f_code.co_filename
            name = f.tb_frame.f_code.co_name
            lines.append(_M['line'].format(fn=fn, ln=f.tb_lineno, name=name))
    msg = ''.join(traceback.format_exception_only(type(e), e)).strip()
    lines.append(msg)
    return '\n'.join(lines), type(e).__name__

def _figures():
    out = []
    if 'matplotlib.pyplot' in sys.modules:
        plt = sys.modules['matplotlib.pyplot']
        for num in plt.get_fignums():
            fig = plt.figure(num)
            b = io.BytesIO()
            fig.savefig(b, format='png', dpi=96, bbox_inches='tight')
            out.append(base64.b64encode(b.getvalue()).decode('ascii'))
        plt.close('all')
    return out

def __pq_run(code, tests_json, stdin_text, lang='bg'):
    global _M
    _M = _MSG.get(lang, _MSG['bg'])
    tests = json.loads(tests_json) if tests_json else []
    lines = stdin_text.split('\n') if stdin_text else []
    if lines and lines[-1] == '':
        lines.pop()
    def _input(prompt=''):
        print(prompt, end='')
        if not lines:
            raise EOFError(_M['eof'])
        v = lines.pop(0)
        print(v)
        return v
    builtins.input = _input
    tee = _Tee(sys.stdout)
    old = sys.stdout
    sys.stdout = tee
    ns = {'__name__': '__main__', '_source': code}
    res = {'ok': True, 'error': None, 'errorType': None, 'tests': [], 'images': []}
    try:
        try:
            exec(compile(code, _M['file'], 'exec'), ns)
        except BaseException as e:
            if isinstance(e, KeyboardInterrupt):
                raise
            res['ok'] = False
            res['error'], res['errorType'] = _fmt_exc(e)
            if isinstance(e, SystemExit):
                res['ok'], res['error'], res['errorType'] = True, None, None
        ns['_output'] = tee.buf.getvalue()
        if tests:
            for t in tests:
                item = {'name': t.get('name', 'test'), 'passed': False, 'msg': ''}
                if not res['ok']:
                    item['msg'] = _M['stopped']
                else:
                    real_stdout = sys.stdout
                    sys.stdout = io.StringIO()  # keep test noise out of the console
                    try:
                        exec(compile(t['code'], _M['test'], 'exec'), ns)
                        item['passed'] = True
                    except AssertionError as e:
                        item['msg'] = str(e) or _M['wrong']
                    except Exception as e:
                        item['msg'] = f'{type(e).__name__}: {e}'
                    finally:
                        sys.stdout = real_stdout
                res['tests'].append(item)
        try:
            res['images'] = _figures()
        except Exception as e:
            print(f"{_M['plot']} {e}")
    finally:
        sys.stdout = old
    return json.dumps(res, ensure_ascii=False)
`

async function init() {
  const base = new URL('./pyodide/', self.location.href).href
  py = await loadPyodide({ indexURL: base, packageBaseUrl: PACKAGE_CDN })
  py.setStdout({ batched: (s) => self.postMessage({ type: 'out', text: s + '\n' }) })
  py.setStderr({ batched: (s) => self.postMessage({ type: 'err', text: s + '\n' }) })
  await py.runPythonAsync(HARNESS)
  harness = py.globals.get('__pq_run')
  self.postMessage({ type: 'ready', version: py.version })
}

const initPromise = init().catch((e) => {
  self.postMessage({ type: 'fatal', text: String(e && e.message ? e.message : e) })
  throw e
})

self.onmessage = async (ev) => {
  const { id, code, tests, stdin, lang } = ev.data
  try {
    await initPromise
    await py.loadPackagesFromImports(code, {
      messageCallback: (m) => self.postMessage({ type: 'status', text: m }),
      errorCallback: (m) => self.postMessage({ type: 'err', text: m + '\n' })
    })
    self.postMessage({ type: 'started', id })
    const out = harness(code, JSON.stringify(tests || []), stdin || '', lang || 'bg')
    self.postMessage({ type: 'done', id, result: JSON.parse(out) })
  } catch (e) {
    self.postMessage({ type: 'done', id, result: { ok: false, error: String(e && e.message ? e.message : e), errorType: 'InternalError', tests: [], images: [] } })
  }
}
