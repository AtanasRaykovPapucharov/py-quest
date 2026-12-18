// Practice tasks (★★ / ★★★) for the AI Tower, keyed by lesson id.
// Inspired by Gaurav "Building AI Agents with Python" and Tuckfield "Dive Into Data Science".
import { L, py, md } from '../i18n.js'

export default {
  'agent-loop': [
    {
      stars: 2,
      title: L('Агент-термостат', 'A thermostat agent'),
      task: L(md`Агент без AI (Gaurav, гл. 1): възприема → решава → действа. Напиши \`thermostat(temps, target=21, band=1)\` → списък с действия за всяко измерване: \`'heat'\` под \`target − band\`, \`'cool'\` над \`target + band\`, иначе \`'idle'\`.`, md`An agent with no AI (Gaurav, ch. 1): perceive → decide → act. Write \`thermostat(temps, target=21, band=1)\` → a list of actions, one per reading: \`'heat'\` below \`target − band\`, \`'cool'\` above \`target + band\`, otherwise \`'idle'\`.`),
      hint: L('Обикновен for с if/elif/else.', 'A plain for loop with if/elif/else.'),
      starter: py`def thermostat(temps, target=21, band=1):
    return []

print(thermostat([18, 20, 21, 22.5, 25]))`,
      solution: py`def thermostat(temps, target=21, band=1):
    actions = []
    for t in temps:
        if t < target - band:
            actions.append('heat')
        elif t > target + band:
            actions.append('cool')
        else:
            actions.append('idle')
    return actions

print(thermostat([18, 20, 21, 22.5, 25]))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert thermostat([18, 20, 21, 22.5, 25]) == ['heat', 'idle', 'idle', 'cool', 'cool']` },
        { name: L('граници', 'boundaries'), code: py`assert thermostat([19, 23], target=21, band=2) == ['idle', 'idle']` }
      ]
    },
    {
      stars: 3,
      title: L('Цикъл с лимит и история', 'A loop with a limit and history'),
      task: L(md`Напиши \`run_loop(model, task, max_steps=5)\`: \`model(history)\` връща речник \`{'done': bool, 'text': str}\`. Пази \`history\` (списък, започващ с task), добавяй всяко \`text\`; ако \`done\` → върни \`text\`; след max_steps без край върни \`'STOP'\`.`, md`Write \`run_loop(model, task, max_steps=5)\`: \`model(history)\` returns a dict \`{'done': bool, 'text': str}\`. Keep a \`history\` (a list starting with task), append every \`text\`; if \`done\` → return \`text\`; after max_steps with no end return \`'STOP'\`.`),
      hint: L('for _ in range(max_steps): reply = model(history); history.append(reply["text"]) …', 'for _ in range(max_steps): reply = model(history); history.append(reply["text"]) …'),
      starter: py`def run_loop(model, task, max_steps=5):
    return 'STOP'

def counter_model(history):
    n = len(history)
    return {'done': n >= 3, 'text': f'step {n}'}

print(run_loop(counter_model, 'count'))`,
      solution: py`def run_loop(model, task, max_steps=5):
    history = [task]
    for _ in range(max_steps):
        reply = model(history)
        history.append(reply['text'])
        if reply['done']:
            return reply['text']
    return 'STOP'

def counter_model(history):
    n = len(history)
    return {'done': n >= 3, 'text': f'step {n}'}

print(run_loop(counter_model, 'count'))`,
      tests: [
        { name: L('спира', 'finishes'), code: py`assert run_loop(counter_model, 'count') == 'step 3'` },
        { name: L('лимит', 'limit'), code: py`assert run_loop(lambda h: {'done': False, 'text': 'again'}, 't', max_steps=4) == 'STOP'` },
        { name: L('историята расте', 'history grows'), code: py`seen = []
def spy(h):
    seen.append(len(h)); return {'done': len(h) == 2, 'text': 'x'}
run_loop(spy, 't'); assert seen == [1, 2]` }
      ]
    }
  ],
  tools: [
    {
      stars: 2,
      title: L('Описание на инструмент', 'Describing a tool'),
      task: L(md`Моделът научава за инструментите от **описание** (схема). Напиши \`describe(fn)\` → речник \`{'name': името, 'description': първия ред на docstring-а, 'params': [имената на параметрите]}\`. Използвай \`inspect.signature\`.`, md`The model learns about tools from a **description** (schema). Write \`describe(fn)\` → a dict \`{'name': the name, 'description': the first line of the docstring, 'params': [parameter names]}\`. Use \`inspect.signature\`.`),
      hint: L("list(inspect.signature(fn).parameters); (fn.__doc__ or '').strip().splitlines()[0].", "list(inspect.signature(fn).parameters); (fn.__doc__ or '').strip().splitlines()[0]."),
      starter: py`import inspect

def describe(fn):
    return {}

def get_weather(city, units='C'):
    """Return the weather for a city.

    More details here."""
    return '12°C'

print(describe(get_weather))`,
      solution: py`import inspect

def describe(fn):
    doc = (fn.__doc__ or '').strip()
    return {'name': fn.__name__,
            'description': doc.splitlines()[0] if doc else '',
            'params': list(inspect.signature(fn).parameters)}

def get_weather(city, units='C'):
    """Return the weather for a city.

    More details here."""
    return '12°C'

print(describe(get_weather))`,
      tests: [
        { name: 'get_weather', code: py`assert describe(get_weather) == {'name': 'get_weather', 'description': 'Return the weather for a city.', 'params': ['city', 'units']}` },
        { name: L('без docstring', 'no docstring'), code: py`def f(a, b): return a
assert describe(f) == {'name': 'f', 'description': '', 'params': ['a', 'b']}` }
      ]
    },
    {
      stars: 3,
      title: L('Проверка на аргументите', 'Validating arguments'),
      task: L(md`Преди да извикаш инструмент, провери аргументите от модела спрямо схема \`{'param': тип}\`. Напиши \`validate(args, schema)\` → списък с грешки (празен = всичко е наред):
- липсващ параметър → \`'missing: <p>'\`
- излишен параметър → \`'unexpected: <p>'\`
- грешен тип → \`'type: <p>'\` (\`isinstance\`; \`bool\` **не** се приема за \`int\`)

Грешките — в реда: липсващи, излишни, типове; всяка група по азбучен ред.`, md`Before calling a tool, check the model’s arguments against a schema \`{'param': type}\`. Write \`validate(args, schema)\` → a list of errors (empty = all good):
- a missing parameter → \`'missing: <p>'\`
- an extra parameter → \`'unexpected: <p>'\`
- a wrong type → \`'type: <p>'\` (\`isinstance\`; \`bool\` is **not** accepted as \`int\`)

Errors go in the order: missing, unexpected, types; each group alphabetically.`),
      hint: L('sorted(set(schema) − set(args)); за типа: isinstance(v, t) and not (t is int and isinstance(v, bool)).', 'sorted(set(schema) − set(args)); for the type: isinstance(v, t) and not (t is int and isinstance(v, bool)).'),
      starter: py`def validate(args, schema):
    return []

schema = {'city': str, 'days': int}
print(validate({'city': 'Rome', 'days': 3}, schema))
print(validate({'city': 5, 'extra': 1}, schema))`,
      solution: py`def validate(args, schema):
    errors = [f'missing: {p}' for p in sorted(set(schema) - set(args))]
    errors += [f'unexpected: {p}' for p in sorted(set(args) - set(schema))]
    for p in sorted(set(args) & set(schema)):
        t, v = schema[p], args[p]
        if not isinstance(v, t) or (t is int and isinstance(v, bool)):
            errors.append(f'type: {p}')
    return errors

schema = {'city': str, 'days': int}
print(validate({'city': 'Rome', 'days': 3}, schema))
print(validate({'city': 5, 'extra': 1}, schema))`,
      tests: [
        { name: 'ok', code: py`assert validate({'city': 'Rome', 'days': 3}, {'city': str, 'days': int}) == []` },
        { name: L('грешки', 'errors'), code: py`assert validate({'city': 5, 'extra': 1}, {'city': str, 'days': int}) == ['missing: days', 'unexpected: extra', 'type: city']` },
        { name: 'bool ≠ int', code: py`assert validate({'days': True}, {'days': int}) == ['type: days']` }
      ]
    }
  ],
  memory: [
    {
      stars: 2,
      title: L('Плъзгащ се прозорец', 'A sliding window'),
      task: L(md`Краткосрочната памет пази само последните съобщения. Напиши \`trim(messages, max_messages)\`: ако първото съобщение е системно (\`role == 'system'\`), то **винаги остава**; от останалите пази последните, така че общо да са най-много \`max_messages\`.`, md`Short-term memory keeps only the latest messages. Write \`trim(messages, max_messages)\`: if the first message is a system one (\`role == 'system'\`) it **always stays**; of the rest keep the latest so that there are at most \`max_messages\` in total.`),
      hint: L('Отдели system = messages[:1] ако е системно; rest[-(max − len(system)):].', 'Split off system = messages[:1] if it’s a system one; rest[-(max − len(system)):].'),
      starter: py`def trim(messages, max_messages):
    return messages

msgs = [{'role': 'system', 'content': 'be nice'}] + [{'role': 'user', 'content': str(i)} for i in range(6)]
print([m['content'] for m in trim(msgs, 3)])`,
      solution: py`def trim(messages, max_messages):
    system = messages[:1] if messages and messages[0]['role'] == 'system' else []
    rest = messages[len(system):]
    keep = max_messages - len(system)
    return system + (rest[-keep:] if keep > 0 else [])

msgs = [{'role': 'system', 'content': 'be nice'}] + [{'role': 'user', 'content': str(i)} for i in range(6)]
print([m['content'] for m in trim(msgs, 3)])`,
      tests: [
        { name: L('със system', 'with system'), code: py`assert [m['content'] for m in trim(msgs, 3)] == ['be nice', '4', '5']` },
        { name: L('без system', 'no system'), code: py`u = [{'role': 'user', 'content': str(i)} for i in range(5)]; assert [m['content'] for m in trim(u, 2)] == ['3', '4']` },
        { name: L('къс разговор', 'short chat'), code: py`assert trim(msgs[:2], 10) == msgs[:2]` }
      ]
    },
    {
      stars: 3,
      title: L('Бюджет от токени', 'A token budget'),
      task: L(md`Моделите имат ограничение в **токени**, не в съобщения. Приеми, че токенът е ~4 символа: \`tokens(text) = len(text) // 4 + 1\`. Напиши \`fit_budget(messages, budget)\`: пази системното (ако има) и **най-новите** съобщения, докато сборът от токените им е ≤ budget. Редът се запазва.`, md`Models are limited in **tokens**, not messages. Assume a token is ~4 characters: \`tokens(text) = len(text) // 4 + 1\`. Write \`fit_budget(messages, budget)\`: keep the system message (if any) and the **newest** messages while their total tokens are ≤ budget. The order is preserved.`),
      hint: L('Обхождай reversed(rest), добавяй, докато има бюджет; накрая обърни.', 'Walk reversed(rest), adding while there’s budget; reverse at the end.'),
      starter: py`def tokens(text):
    return len(text) // 4 + 1

def fit_budget(messages, budget):
    return messages

msgs = [{'role': 'system', 'content': 'x' * 8}] + [{'role': 'user', 'content': 'y' * 20} for _ in range(5)]
print(len(fit_budget(msgs, 20)))`,
      solution: py`def tokens(text):
    return len(text) // 4 + 1

def fit_budget(messages, budget):
    system = messages[:1] if messages and messages[0]['role'] == 'system' else []
    used = sum(tokens(m['content']) for m in system)
    kept = []
    for m in reversed(messages[len(system):]):
        t = tokens(m['content'])
        if used + t > budget:
            break
        kept.append(m)
        used += t
    return system + kept[::-1]

msgs = [{'role': 'system', 'content': 'x' * 8}] + [{'role': 'user', 'content': 'y' * 20} for _ in range(5)]
print(len(fit_budget(msgs, 20)))`,
      tests: [
        { name: L('бюджет', 'budget'), code: py`r = fit_budget(msgs, 20); assert len(r) == 3 and r[0]['role'] == 'system'` },
        { name: L('най-новите', 'newest'), code: py`u = [{'role': 'user', 'content': c} for c in ['aaaa', 'bbbb', 'cccc']]; assert [m['content'] for m in fit_budget(u, 4)] == ['bbbb', 'cccc']` },
        { name: L('спира при първото, което не се побира', 'stops at the first that doesn’t fit'), code: py`u = [{'role': 'user', 'content': c} for c in ['a', 'b' * 40, 'c']]; assert [m['content'] for m in fit_budget(u, 5)] == ['c']` }
      ]
    }
  ],
  rag: [
    {
      stars: 2,
      title: L('Нарязване на текст', 'Chunking text'),
      task: L(md`Преди индексиране документите се режат на **парчета с препокриване**. Напиши \`chunk(words, size, overlap)\` → списък от списъци думи: всяко парче има до \`size\` думи и започва \`size − overlap\` думи след предишното. Последното парче може да е по-късо; не добавяй парче, изцяло съдържащо се в предишното.`, md`Before indexing, documents are cut into **overlapping chunks**. Write \`chunk(words, size, overlap)\` → a list of word lists: each chunk has up to \`size\` words and starts \`size − overlap\` words after the previous one. The last chunk may be shorter; don’t add a chunk fully contained in the previous one.`),
      hint: L('step = size − overlap; for start in range(0, len(words), step) … спри, когато start + size ≥ len(words).', 'step = size − overlap; for start in range(0, len(words), step) … stop once start + size ≥ len(words).'),
      starter: py`def chunk(words, size, overlap):
    return [words]

print(chunk('a b c d e f g'.split(), 3, 1))`,
      solution: py`def chunk(words, size, overlap):
    step = size - overlap
    out = []
    for start in range(0, len(words), step):
        out.append(words[start:start + size])
        if start + size >= len(words):
            break
    return out

print(chunk('a b c d e f g'.split(), 3, 1))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert chunk('a b c d e f g'.split(), 3, 1) == [['a', 'b', 'c'], ['c', 'd', 'e'], ['e', 'f', 'g']]` },
        { name: L('по-късо последно', 'shorter last'), code: py`assert chunk(list('abcdefgh'), 4, 1) == [list('abcd'), list('defg'), list('gh')]` },
        { name: L('без препокриване', 'no overlap'), code: py`assert chunk(list('abcd'), 2, 0) == [['a', 'b'], ['c', 'd']] and chunk([], 3, 1) == []` }
      ]
    },
    {
      stars: 3,
      title: L('TF-IDF търсене', 'TF-IDF search'),
      task: L(md`Простото броене на общи думи надценява честите думи („и“, „the“). **TF-IDF** ги наказва: \`idf(w) = ln(N / df(w))\`, където df е броят документи с думата. Напиши \`search(docs, query)\` → индекса на документа с най-голям сбор \`Σ tf(w, doc) · idf(w)\` за думите от заявката (малки букви, \`split()\`). При равенство — по-малкият индекс.`, md`Plain word-overlap counting overrates common words (“and”, “the”). **TF-IDF** penalises them: \`idf(w) = ln(N / df(w))\`, where df is the number of documents containing the word. Write \`search(docs, query)\` → the index of the document with the largest sum \`Σ tf(w, doc) · idf(w)\` over the query words (lowercase, \`split()\`). On a tie — the smaller index.`),
      hint: L('tf = doc_words.count(w); дума, която я няма в никой документ, се пропуска.', 'tf = doc_words.count(w); a word found in no document is skipped.'),
      starter: py`import math

def search(docs, query):
    return 0

docs = ['the cat sat on the mat', 'the dog barked at the cat', 'python is the best language']
print(search(docs, 'the python'))`,
      solution: py`import math

def search(docs, query):
    tokenized = [d.lower().split() for d in docs]
    N = len(docs)
    scores = []
    for words in tokenized:
        s = 0.0
        for w in query.lower().split():
            df = sum(w in d for d in tokenized)
            if df:
                s += words.count(w) * math.log(N / df)
        scores.append(s)
    return max(range(N), key=lambda i: (scores[i], -i))

docs = ['the cat sat on the mat', 'the dog barked at the cat', 'python is the best language']
print(search(docs, 'the python'))`,
      tests: [
        { name: L('честата дума не печели', 'common word doesn’t win'), code: py`assert search(docs, 'the python') == 2` },
        { name: 'dog', code: py`assert search(docs, 'dog cat') == 1` },
        { name: L('равенство', 'tie'), code: py`assert search(['a b', 'a c'], 'a') == 0` }
      ]
    }
  ],
  planning: [
    {
      stars: 2,
      title: L('Проверка на план', 'Checking a plan'),
      task: L(md`Преди изпълнение провери плана. Напиши \`check_plan(plan, tools)\` → списък с проблеми:
- \`'step N: unknown tool X'\`, ако инструментът липсва;
- \`'step N: bad ref $K'\`, ако аргумент \`'$K'\` сочи към стъпка, която **не е преди** N.`, md`Check the plan before running it. Write \`check_plan(plan, tools)\` → a list of problems:
- \`'step N: unknown tool X'\` if the tool is missing;
- \`'step N: bad ref $K'\` if an argument \`'$K'\` points to a step that is **not before** N.`),
      hint: L("За всеки аргумент v: ако isinstance(v, str) and v.startswith('$') → k = int(v[1:]); лошо, ако k >= N.", "For each argument v: if isinstance(v, str) and v.startswith('$') → k = int(v[1:]); bad if k >= N."),
      starter: py`def check_plan(plan, tools):
    return []

TOOLS = {'add': None, 'double': None}
plan = [{'tool': 'add', 'args': {'a': 1, 'b': '$1'}}, {'tool': 'fly', 'args': {}}]
print(check_plan(plan, TOOLS))`,
      solution: py`def check_plan(plan, tools):
    problems = []
    for n, step in enumerate(plan):
        if step['tool'] not in tools:
            problems.append(f'step {n}: unknown tool {step["tool"]}')
        for v in step.get('args', {}).values():
            if isinstance(v, str) and v.startswith('$') and int(v[1:]) >= n:
                problems.append(f'step {n}: bad ref {v}')
    return problems

TOOLS = {'add': None, 'double': None}
plan = [{'tool': 'add', 'args': {'a': 1, 'b': '$1'}}, {'tool': 'fly', 'args': {}}]
print(check_plan(plan, TOOLS))`,
      tests: [
        { name: L('проблеми', 'problems'), code: py`assert check_plan([{'tool': 'add', 'args': {'a': 1, 'b': '$1'}}, {'tool': 'fly', 'args': {}}], TOOLS) == ['step 0: bad ref $1', 'step 1: unknown tool fly']` },
        { name: L('добър план', 'good plan'), code: py`assert check_plan([{'tool': 'add', 'args': {'a': 1, 'b': 2}}, {'tool': 'double', 'args': {'x': '$0'}}], TOOLS) == []` }
      ]
    },
    {
      stars: 3,
      title: L('Ред на задачите', 'Task ordering'),
      task: L(md`Сложните планове са **граф от зависимости**: \`{'deploy': ['test', 'build'], 'test': ['build'], 'build': []}\`. Напиши \`order(deps)\` → ред на изпълнение, в който всяка задача е след зависимостите си (**топологично сортиране**). При избор — азбучно най-малката готова задача. При цикъл → \`ValueError\`.`, md`Complex plans are a **dependency graph**: \`{'deploy': ['test', 'build'], 'test': ['build'], 'build': []}\`. Write \`order(deps)\` → an execution order where every task comes after its dependencies (**topological sort**). When there’s a choice — the alphabetically smallest ready task. On a cycle → \`ValueError\`.`),
      hint: L('Повтаряй: ready = sorted(задачи, всички зависимости на които са изпълнени); вземи ready[0]. Ако няма готови, а има останали → цикъл.', 'Repeat: ready = sorted(tasks whose dependencies are all done); take ready[0]. If none are ready but tasks remain → a cycle.'),
      starter: py`def order(deps):
    return list(deps)

print(order({'deploy': ['test', 'build'], 'test': ['build'], 'build': [], 'docs': []}))`,
      solution: py`def order(deps):
    done, out = set(), []
    remaining = set(deps)
    while remaining:
        ready = sorted(t for t in remaining if all(d in done for d in deps[t]))
        if not ready:
            raise ValueError('cycle')
        t = ready[0]
        out.append(t)
        done.add(t)
        remaining.remove(t)
    return out

print(order({'deploy': ['test', 'build'], 'test': ['build'], 'build': [], 'docs': []}))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert order({'deploy': ['test', 'build'], 'test': ['build'], 'build': [], 'docs': []}) == ['build', 'docs', 'test', 'deploy']` },
        { name: L('цикъл', 'cycle'), code: py`try:
    order({'a': ['b'], 'b': ['a']}); assert False, 'ValueError expected'
except ValueError:
    pass` },
        { name: L('празно', 'empty'), code: py`assert order({}) == []` }
      ]
    }
  ],
  'agent-eval': [
    {
      stars: 2,
      title: L('Фалшив модел', 'A fake model'),
      task: L(md`Напиши клас \`ScriptedModel(replies)\`: при всяко извикване \`model(prompt)\` връща следващия отговор по ред и записва prompt в \`model.calls\`. Когато отговорите свършат → \`RuntimeError\`.`, md`Write a class \`ScriptedModel(replies)\`: each call \`model(prompt)\` returns the next reply in order and records the prompt in \`model.calls\`. When the replies run out → \`RuntimeError\`.`),
      hint: L('Пази индекс self.i; __call__ го увеличава.', 'Keep an index self.i; __call__ increments it.'),
      starter: py`class ScriptedModel:
    def __init__(self, replies):
        self.replies = replies

m = ScriptedModel(['hi', 'bye'])
print(m('a'), m('b'), m.calls)`,
      solution: py`class ScriptedModel:
    def __init__(self, replies):
        self.replies = list(replies)
        self.calls = []
        self.i = 0

    def __call__(self, prompt):
        if self.i >= len(self.replies):
            raise RuntimeError('no more scripted replies')
        self.calls.append(prompt)
        reply = self.replies[self.i]
        self.i += 1
        return reply

m = ScriptedModel(['hi', 'bye'])
print(m('a'), m('b'), m.calls)`,
      tests: [
        { name: L('ред', 'order'), code: py`m = ScriptedModel(['hi', 'bye']); assert (m('a'), m('b')) == ('hi', 'bye') and m.calls == ['a', 'b']` },
        { name: L('свършиха', 'run out'), code: py`m = ScriptedModel(['x']); m('p')
try:
    m('q'); assert False, 'RuntimeError expected'
except RuntimeError:
    pass` }
      ]
    },
    {
      stars: 3,
      title: L('Сравнение на версии', 'Comparing versions'),
      task: L(md`Промени промпта → пусни оценките за старата и новата версия. Напиши \`compare(results_old, results_new)\`, където всяко е речник \`{случай: True/False}\` → речник:
- \`'fixed'\` — сортиран списък със случаите, паднали преди и минаващи сега;
- \`'regressed'\` — минавали преди, падащи сега;
- \`'delta'\` — промяната в процента успех (нов − стар), закръглена до 3 знака.

Регресиите са по-важни от подобренията — една регресия може да блокира пускането!`, md`Change the prompt → run the evals for the old and new versions. Write \`compare(results_old, results_new)\`, each a dict \`{case: True/False}\` → a dict:
- \`'fixed'\` — a sorted list of cases that failed before and pass now;
- \`'regressed'\` — passed before, fail now;
- \`'delta'\` — the change in success rate (new − old), rounded to 3 places.

Regressions matter more than improvements — a single regression can block a release!`),
      hint: L('Обхождай общите ключове; процент = sum(values) / len.', 'Walk the shared keys; rate = sum(values) / len.'),
      starter: py`def compare(old, new):
    return {'fixed': [], 'regressed': [], 'delta': 0.0}

old = {'q1': True, 'q2': False, 'q3': True, 'q4': False}
new = {'q1': True, 'q2': True, 'q3': False, 'q4': True}
print(compare(old, new))`,
      solution: py`def compare(old, new):
    keys = sorted(set(old) & set(new))
    fixed = [k for k in keys if not old[k] and new[k]]
    regressed = [k for k in keys if old[k] and not new[k]]
    rate = lambda d: sum(d.values()) / len(d) if d else 0.0
    return {'fixed': fixed, 'regressed': regressed, 'delta': round(rate(new) - rate(old), 3)}

old = {'q1': True, 'q2': False, 'q3': True, 'q4': False}
new = {'q1': True, 'q2': True, 'q3': False, 'q4': True}
print(compare(old, new))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert compare({'q1': True, 'q2': False, 'q3': True, 'q4': False}, {'q1': True, 'q2': True, 'q3': False, 'q4': True}) == {'fixed': ['q2', 'q4'], 'regressed': ['q3'], 'delta': 0.25}` },
        { name: L('без промяна', 'no change'), code: py`assert compare({'a': True}, {'a': True}) == {'fixed': [], 'regressed': [], 'delta': 0.0}` }
      ]
    }
  ],
  knn: [
    {
      stars: 2,
      title: L('Манхатънско разстояние', 'Manhattan distance'),
      task: L(md`Освен евклидовото, k-NN може да ползва **манхатънско** разстояние \`Σ|aᵢ − bᵢ|\` („по улиците“). Напиши \`manhattan(a, b)\` и \`nearest(point, data, dist)\` → етикета на най-близкия пример от \`data = [(вектор, етикет), …]\` по подадената функция за разстояние.`, md`Besides Euclidean, k-NN can use the **Manhattan** distance \`Σ|aᵢ − bᵢ|\` (“along the streets”). Write \`manhattan(a, b)\` and \`nearest(point, data, dist)\` → the label of the closest example in \`data = [(vector, label), …]\` using the given distance function.`),
      hint: L('min(data, key=lambda ex: dist(point, ex[0]))[1]', 'min(data, key=lambda ex: dist(point, ex[0]))[1]'),
      starter: py`import math

def manhattan(a, b):
    return 0

def nearest(point, data, dist):
    return None

data = [((0, 0), 'A'), ((3, 3), 'B'), ((0, 4), 'C')]
print(manhattan((1, 2), (4, 0)), nearest((2, 3), data, manhattan))`,
      solution: py`import math

def manhattan(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))

def nearest(point, data, dist):
    return min(data, key=lambda ex: dist(point, ex[0]))[1]

data = [((0, 0), 'A'), ((3, 3), 'B'), ((0, 4), 'C')]
print(manhattan((1, 2), (4, 0)), nearest((2, 3), data, manhattan))`,
      tests: [
        { name: 'manhattan', code: py`assert manhattan((1, 2), (4, 0)) == 5 and manhattan((1, 1, 1), (1, 1, 1)) == 0` },
        { name: L('метриката има значение', 'the metric matters'), code: py`d = [((0, 3), 'A'), ((2, 2), 'B')]; assert nearest((0, 0), d, manhattan) == 'A' and nearest((0, 0), d, math.dist) == 'B'` }
      ]
    },
    {
      stars: 3,
      title: L('Избор на k с кръстосана проверка', 'Choosing k by cross-validation'),
      task: L(md`Напиши \`knn_predict(train, x, k)\` (мнозинство сред k-те най-близки, евклидово; при равен вот — етикетът на най-близкия съсед сред равните) и \`loo_accuracy(data, k)\` — **leave-one-out**: за всеки пример обучи на всички останали и провери дали го познава. Върни дела познати.`, md`Write \`knn_predict(train, x, k)\` (majority among the k nearest, Euclidean; on a tied vote — the label of the nearest neighbour among the tied ones) and \`loo_accuracy(data, k)\` — **leave-one-out**: for each example train on all the others and check whether it’s predicted correctly. Return the fraction correct.`),
      hint: L('neigh = sorted(train, key=…)[:k]; Counter(labels); кандидати с максимален вот; първият в neigh, чийто етикет е кандидат.', 'neigh = sorted(train, key=…)[:k]; Counter(labels); candidates with the top vote; the first in neigh whose label is a candidate.'),
      starter: py`import math
from collections import Counter

def knn_predict(train, x, k):
    return None

def loo_accuracy(data, k):
    return 0.0

data = [((1, 1), 'a'), ((1, 2), 'a'), ((2, 1), 'a'), ((6, 6), 'b'), ((6, 7), 'b'), ((7, 6), 'b'), ((4, 4), 'a')]
print([round(loo_accuracy(data, k), 3) for k in (1, 3, 5)])`,
      solution: py`import math
from collections import Counter

def knn_predict(train, x, k):
    neigh = sorted(train, key=lambda ex: math.dist(ex[0], x))[:k]
    votes = Counter(label for _, label in neigh)
    top = max(votes.values())
    for _, label in neigh:
        if votes[label] == top:
            return label

def loo_accuracy(data, k):
    ok = 0
    for i, (x, y) in enumerate(data):
        train = data[:i] + data[i + 1:]
        ok += knn_predict(train, x, k) == y
    return ok / len(data)

data = [((1, 1), 'a'), ((1, 2), 'a'), ((2, 1), 'a'), ((6, 6), 'b'), ((6, 7), 'b'), ((7, 6), 'b'), ((4, 4), 'a')]
print([round(loo_accuracy(data, k), 3) for k in (1, 3, 5)])`,
      tests: [
        { name: 'knn_predict', code: py`assert knn_predict(data, (1.5, 1.5), 3) == 'a' and knn_predict(data, (6.5, 6.5), 3) == 'b'` },
        { name: L('равен вот', 'tied vote'), code: py`assert knn_predict([((0, 0), 'x'), ((3, 0), 'y')], (1, 0), 2) == 'x'` },
        { name: 'LOO', code: py`assert abs(loo_accuracy(data, 1) - 6 / 7) < 1e-12 and loo_accuracy(data, 3) == 1.0` }
      ]
    }
  ],
  perceptron: [
    {
      stars: 2,
      title: L('Логически врати', 'Logic gates'),
      task: L(md`Перцептронът с тегла и праг е **логическа врата**. Напиши \`neuron(w1, w2, b)\` → функция \`f(x1, x2)\` = 1, ако \`w1·x1 + w2·x2 + b > 0\`, иначе 0. После подбери тегла за \`AND\`, \`OR\` и \`NAND\` (константи \`AND = neuron(...)\` и т.н.).`, md`A perceptron with weights and a threshold is a **logic gate**. Write \`neuron(w1, w2, b)\` → a function \`f(x1, x2)\` = 1 if \`w1·x1 + w2·x2 + b > 0\`, else 0. Then pick weights for \`AND\`, \`OR\` and \`NAND\` (constants \`AND = neuron(...)\` and so on).`),
      hint: L('AND: w = (1, 1), b = −1.5; OR: b = −0.5; NAND: обърни знаците на AND.', 'AND: w = (1, 1), b = −1.5; OR: b = −0.5; NAND: flip the signs of AND.'),
      starter: py`def neuron(w1, w2, b):
    return lambda x1, x2: 0

AND = neuron(0, 0, 0)
OR = neuron(0, 0, 0)
NAND = neuron(0, 0, 0)

for x in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(x, AND(*x), OR(*x), NAND(*x))`,
      solution: py`def neuron(w1, w2, b):
    return lambda x1, x2: 1 if w1 * x1 + w2 * x2 + b > 0 else 0

AND = neuron(1, 1, -1.5)
OR = neuron(1, 1, -0.5)
NAND = neuron(-1, -1, 1.5)

for x in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(x, AND(*x), OR(*x), NAND(*x))`,
      tests: [
        { name: 'AND / OR / NAND', code: py`X = [(0, 0), (0, 1), (1, 0), (1, 1)]; assert [AND(*x) for x in X] == [0, 0, 0, 1] and [OR(*x) for x in X] == [0, 1, 1, 1] and [NAND(*x) for x in X] == [1, 1, 1, 0]` },
        { name: L('XOR от врати', 'XOR from gates'), code: py`X = [(0, 0), (0, 1), (1, 0), (1, 1)]; assert [AND(OR(*x), NAND(*x)) for x in X] == [0, 1, 1, 0]` }
      ]
    },
    {
      stars: 3,
      title: L('Сходимост на перцептрона', 'Perceptron convergence'),
      task: L(md`Напиши \`train_until(data, lr=0.1, max_epochs=100)\` → \`(w, b, epochs)\`: учи перцептрона (тегла от нули) **епоха по епоха**, докато мине епоха **без нито една грешка**; \`epochs\` е броят изпълнени епохи (включително последната чиста). Ако не се научи за max_epochs → \`epochs = -1\`. (Теоремата за сходимост: за линейно разделими данни винаги спира.)`, md`Write \`train_until(data, lr=0.1, max_epochs=100)\` → \`(w, b, epochs)\`: train the perceptron (weights from zero) **epoch by epoch** until an epoch passes **without a single mistake**; \`epochs\` is the number of epochs run (including the final clean one). If it doesn’t learn within max_epochs → \`epochs = -1\`. (The convergence theorem: for linearly separable data it always stops.)`),
      hint: L('Брой грешките в епохата; ако са 0 → return. Предсказание: 1 if w·x + b > 0 else 0.', 'Count the mistakes in the epoch; if 0 → return. Prediction: 1 if w·x + b > 0 else 0.'),
      starter: py`def train_until(data, lr=0.1, max_epochs=100):
    w, b = [0.0, 0.0], 0.0
    return w, b, -1

OR_DATA = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]
XOR_DATA = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
print(train_until(OR_DATA), train_until(XOR_DATA)[2])`,
      solution: py`def train_until(data, lr=0.1, max_epochs=100):
    w, b = [0.0, 0.0], 0.0
    for epoch in range(1, max_epochs + 1):
        mistakes = 0
        for x, y in data:
            pred = 1 if w[0] * x[0] + w[1] * x[1] + b > 0 else 0
            err = y - pred
            if err:
                mistakes += 1
                w = [w[0] + lr * err * x[0], w[1] + lr * err * x[1]]
                b += lr * err
        if mistakes == 0:
            return w, b, epoch
    return w, b, -1

OR_DATA = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]
XOR_DATA = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
print(train_until(OR_DATA), train_until(XOR_DATA)[2])`,
      tests: [
        { name: 'OR', code: py`w, b, e = train_until(OR_DATA); assert e > 0 and all((w[0] * x[0] + w[1] * x[1] + b > 0) == bool(y) for x, y in OR_DATA)` },
        { name: L('брой епохи', 'epoch count'), code: py`assert train_until(OR_DATA)[2] == 4` },
        { name: L('XOR не се учи', 'XOR never learns'), code: py`assert train_until(XOR_DATA, max_epochs=50)[2] == -1` }
      ]
    }
  ],
  'xor-network': [
    {
      stars: 2,
      title: L('Прав пас с матрици', 'A forward pass with matrices'),
      task: L(md`Напиши прав пас на мрежа 2-2-1 **с NumPy**: \`forward(X, W1, b1, W2, b2)\` → изходите за всички редове на X наведнъж: \`H = σ(X·W1 + b1)\`, \`out = σ(H·W2 + b2)\`. Тегла на ръка за XOR (W1 = [[20, −20], [20, −20]], b1 = [−10, 30], W2 = [20, 20], b2 = −30).`, md`Write a forward pass of a 2-2-1 network **with NumPy**: \`forward(X, W1, b1, W2, b2)\` → the outputs for all rows of X at once: \`H = σ(X·W1 + b1)\`, \`out = σ(H·W2 + b2)\`. Hand-picked weights for XOR (W1 = [[20, −20], [20, −20]], b1 = [−10, 30], W2 = [20, 20], b2 = −30).`),
      hint: L('sigmoid = lambda z: 1 / (1 + np.exp(-z)); @ е матрично умножение.', 'sigmoid = lambda z: 1 / (1 + np.exp(-z)); @ is matrix multiplication.'),
      starter: py`import numpy as np

def forward(X, W1, b1, W2, b2):
    return np.zeros(len(X))

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
W1 = np.array([[20, -20], [20, -20]]); b1 = np.array([-10, 30])
W2 = np.array([20, 20]); b2 = -30
print(forward(X, W1, b1, W2, b2).round(3))`,
      solution: py`import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def forward(X, W1, b1, W2, b2):
    H = sigmoid(X @ W1 + b1)
    return sigmoid(H @ W2 + b2)

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
W1 = np.array([[20, -20], [20, -20]]); b1 = np.array([-10, 30])
W2 = np.array([20, 20]); b2 = -30
print(forward(X, W1, b1, W2, b2).round(3))`,
      tests: [
        { name: 'XOR', code: py`assert np.array_equal(forward(X, W1, b1, W2, b2).round(), [0, 1, 1, 0])` },
        { name: L('форма', 'shape'), code: py`assert forward(np.zeros((7, 2)), W1, b1, W2, b2).shape == (7,)` }
      ]
    },
    {
      stars: 3,
      title: L('Проверка на градиента', 'Gradient check'),
      task: L(md`Как да си сигурен, че backpropagation е правилен? Сравни го с **числения** градиент! Напиши \`numeric_grad(loss, params, h=1e-5)\` → списък от \`(loss(p + h·eᵢ) − loss(p − h·eᵢ)) / 2h\` за всеки параметър i (params е списък от числа; не го променяй трайно).

Тестът ще сравни аналитичния градиент на един неврон с твоя числен.`, md`How can you be sure backpropagation is right? Compare it with the **numerical** gradient! Write \`numeric_grad(loss, params, h=1e-5)\` → a list of \`(loss(p + h·eᵢ) − loss(p − h·eᵢ)) / 2h\` for each parameter i (params is a list of numbers; don’t change it permanently).

The test compares the analytic gradient of one neuron with your numerical one.`),
      hint: L('За всяко i: копие p = list(params); p[i] += h; … p[i] −= 2h; …', 'For each i: copy p = list(params); p[i] += h; … p[i] −= 2h; …'),
      starter: py`import math

def numeric_grad(loss, params, h=1e-5):
    return [0.0] * len(params)

print(numeric_grad(lambda p: p[0] ** 2 + 3 * p[1], [2.0, 5.0]))`,
      solution: py`import math

def numeric_grad(loss, params, h=1e-5):
    grads = []
    for i in range(len(params)):
        plus = list(params); plus[i] += h
        minus = list(params); minus[i] -= h
        grads.append((loss(plus) - loss(minus)) / (2 * h))
    return grads

print(numeric_grad(lambda p: p[0] ** 2 + 3 * p[1], [2.0, 5.0]))`,
      tests: [
        { name: L('прост', 'simple'), code: py`g = numeric_grad(lambda p: p[0] ** 2 + 3 * p[1], [2.0, 5.0]); assert abs(g[0] - 4) < 1e-6 and abs(g[1] - 3) < 1e-6` },
        { name: L('неврон', 'neuron'), code: py`sig = lambda z: 1 / (1 + math.exp(-z))
x, y = (0.5, -1.0), 1.0
def loss(p):
    out = sig(p[0] * x[0] + p[1] * x[1] + p[2]); return 0.5 * (out - y) ** 2
p = [0.3, -0.2, 0.1]; out = sig(p[0] * x[0] + p[1] * x[1] + p[2]); d = (out - y) * out * (1 - out)
analytic = [d * x[0], d * x[1], d]
assert all(abs(a - n) < 1e-8 for a, n in zip(analytic, numeric_grad(loss, p)))` },
        { name: L('не мутира', 'no mutation'), code: py`p = [1.0, 2.0]; numeric_grad(lambda q: sum(q), p); assert p == [1.0, 2.0]` }
      ]
    }
  ]
}
