// Extra AI lessons: planning (ReAct / plan-and-execute), testing agents, the XOR network (new boss)
// Sources: Gaurav ch. 8 (§8.2 ReAct, §8.3 Plan-and-execute), ch. 11 (§11.1–11.2 testing layers);
// Tuckfield ch. 6 (neural networks); McIntyre ch. 8 (gradient descent, backpropagation); Yao et al. 2022 (ReAct)
import { L, py, md } from '../i18n.js'

export default [
  {
    after: 'rag',
    id: 'planning',
    title: L('Агентът планира', 'The agent makes a plan'),
    emoji: '🗺️',
    xp: 110,
    source: L('Gaurav, гл. 8 (§8.2 ReAct: мисъл → действие → наблюдение, §8.3 Plan-and-execute); Yao et al., „ReAct“ (2022)', 'Gaurav, ch. 8 (§8.2 ReAct: thought → action → observation, §8.3 Plan-and-execute); Yao et al., “ReAct” (2022)'),
    theory: L(md`
Простият цикъл на агента прави **една стъпка наведнъж**. За задачи от много стъпки („намери трите най-евтини полета до Рим, сравни ги и напиши имейл“) агентът има нужда от **стратегия за разсъждение**. Gaurav описва две основни.

### ReAct: мисъл → действие → наблюдение
**ReAct** (Reasoning + Acting, Yao et al., 2022) редува:
~~~
Мисъл: Трябва ми цената на билета.
Действие: search_flights(to="Рим")
Наблюдение: [{"цена": 120, ...}, ...]
Мисъл: Най-евтиният е 120 €. Сега да проверя хотела…
~~~
Моделът „мисли на глас“ преди всяко действие и вижда резултата преди следващото. **Плюс**: гъвкав, реагира на изненади. **Минус**: много извиквания на модела (скъпо и бавно), може да се лута или да зацикли — затова винаги има **лимит на стъпките**.

### Plan-and-execute
Разделя работата на две роли (Gaurav, §8.3):
1. **Планиращ** — моделът веднъж съставя **списък от стъпки** (често в JSON).
2. **Изпълнител** — обикновен код (или по-малък модел) изпълнява стъпките една по една, като резултатът от една стъпка може да е вход за следваща.
3. **Препланиране** — ако стъпка се провали или резултатът е неочакван, планът се преразглежда.

**Плюс**: по-малко извиквания на големия модел, планът може да се **покаже на човек за одобрение** преди изпълнение, лесно се логва и тества. **Минус**: по-малко гъвкав, ако светът се промени по средата.

### Кое кога?
| | ReAct | Plan-and-execute |
|---|---|---|
| Задачата е ясна и стабилна | ок | ✅ |
| Много изненади по пътя | ✅ | с препланиране |
| Цена и скорост | по-скъп | ✅ по-евтин |
| Нужда от одобрение | трудно | ✅ |

### Добри практики
- **Структуриран план** (JSON със стъпки, инструмент и аргументи) се проверява с код преди изпълнение: съществуват ли инструментите? Има ли опасни действия?
- Връзки между стъпките — чрез **препратки** (напр. \`"$0"\` = резултатът от стъпка 0), не чрез копиране на текст.
- При грешка — **спри и докладвай** (или препланирай); не продължавай сляпо с грешни данни.
- **Лимити**: максимален брой стъпки, време и пари.

### Научи повече
- [ReAct: Synergizing Reasoning and Acting (arXiv)](https://arxiv.org/abs/2210.03629)
- [Plan-and-Solve Prompting (arXiv)](https://arxiv.org/abs/2305.04091)
- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)
`, md`
The simple agent loop takes **one step at a time**. For multi-step tasks (“find the three cheapest flights to Rome, compare them and write an email”) the agent needs a **reasoning strategy**. Gaurav describes two main ones.

### ReAct: thought → action → observation
**ReAct** (Reasoning + Acting, Yao et al., 2022) alternates:
~~~
Thought: I need the ticket price.
Action: search_flights(to="Rome")
Observation: [{"price": 120, ...}, ...]
Thought: The cheapest is €120. Now let me check the hotel…
~~~
The model “thinks aloud” before each action and sees the result before the next one. **Pro**: flexible, reacts to surprises. **Con**: many model calls (expensive and slow), it can wander or loop — so there is always a **step limit**.

### Plan-and-execute
Splits the work into two roles (Gaurav, §8.3):
1. **Planner** — the model writes a **list of steps** once (often as JSON).
2. **Executor** — plain code (or a smaller model) runs the steps one by one, and one step’s result can feed the next.
3. **Re-planning** — if a step fails or the result is unexpected, the plan is revisited.

**Pro**: fewer calls to the big model, the plan can be **shown to a human for approval** before running, and it’s easy to log and test. **Con**: less flexible if the world changes midway.

### Which when?
| | ReAct | Plan-and-execute |
|---|---|---|
| Clear, stable task | ok | ✅ |
| Many surprises along the way | ✅ | with re-planning |
| Cost and speed | pricier | ✅ cheaper |
| Needs approval | hard | ✅ |

### Good practice
- A **structured plan** (JSON with steps, tool and arguments) is checked by code before running: do the tools exist? Are there dangerous actions?
- Link steps with **references** (e.g. \`"$0"\` = the result of step 0), not by copying text.
- On an error — **stop and report** (or re-plan); don’t blindly carry on with bad data.
- **Limits**: maximum steps, time and money.

### Learn more
- [ReAct: Synergizing Reasoning and Acting (arXiv)](https://arxiv.org/abs/2210.03629)
- [Plan-and-Solve Prompting (arXiv)](https://arxiv.org/abs/2305.04091)
- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)
`),
    example: {
      code: L(py`import json

# Инструменти
PRICES = {'Рим': 120, 'Париж': 95, 'Лисабон': 140}
def cheapest(cities):
    return min(cities, key=PRICES.get)
def price(city):
    return PRICES[city]
def write_email(city, amount):
    return f'Здравей! Резервирах полет до {city} за {amount} €.'
TOOLS = {'cheapest': cheapest, 'price': price, 'write_email': write_email}

# 1) „Планиращият“ модел връща план като JSON (тук — фалшив, твърдо зададен)
plan_json = '''[
  {"tool": "cheapest",    "args": {"cities": ["Рим", "Париж", "Лисабон"]}},
  {"tool": "price",       "args": {"city": "$0"}},
  {"tool": "write_email", "args": {"city": "$0", "amount": "$1"}}
]'''
plan = json.loads(plan_json)

# 2) Проверка на плана преди изпълнение
assert all(step['tool'] in TOOLS for step in plan), 'непознат инструмент в плана'

# 3) Изпълнител
results = []
for i, step in enumerate(plan):
    args = {k: results[int(v[1:])] if isinstance(v, str) and v.startswith('$') else v
            for k, v in step['args'].items()}
    results.append(TOOLS[step['tool']](**args))
    print(f'стъпка {i}: {step["tool"]}({args}) → {results[-1]}')`, py`import json

# Tools
PRICES = {'Rome': 120, 'Paris': 95, 'Lisbon': 140}
def cheapest(cities):
    return min(cities, key=PRICES.get)
def price(city):
    return PRICES[city]
def write_email(city, amount):
    return f'Hi! I booked a flight to {city} for €{amount}.'
TOOLS = {'cheapest': cheapest, 'price': price, 'write_email': write_email}

# 1) The “planner” model returns a plan as JSON (here a fake, hard-coded one)
plan_json = '''[
  {"tool": "cheapest",    "args": {"cities": ["Rome", "Paris", "Lisbon"]}},
  {"tool": "price",       "args": {"city": "$0"}},
  {"tool": "write_email", "args": {"city": "$0", "amount": "$1"}}
]'''
plan = json.loads(plan_json)

# 2) Check the plan before running it
assert all(step['tool'] in TOOLS for step in plan), 'unknown tool in plan'

# 3) Executor
results = []
for i, step in enumerate(plan):
    args = {k: results[int(v[1:])] if isinstance(v, str) and v.startswith('$') else v
            for k, v in step['args'].items()}
    results.append(TOOLS[step['tool']](**args))
    print(f'step {i}: {step["tool"]}({args}) → {results[-1]}')`)
    },
    quiz: [
      { q: L('Какво редува ReAct?', 'What does ReAct alternate?'), options: [L('Мисъл, действие, наблюдение', 'Thought, action, observation'), L('Обучение и тест', 'Training and testing'), L('Вход и изход', 'Input and output'), L('План и одобрение', 'Plan and approval')], answer: 0, explain: L('Reasoning + Acting.', 'Reasoning + Acting.') },
      { q: L('Основно предимство на plan-and-execute?', 'A key advantage of plan-and-execute?'), options: [L('Безкрайна гъвкавост', 'Endless flexibility'), L('По-малко извиквания на големия модел и план, който може да се одобри', 'Fewer big-model calls and a plan that can be approved'), L('Не ползва инструменти', 'It uses no tools'), L('Не може да греши', 'It cannot fail')], answer: 1, explain: L('Изпълнителят е обикновен код.', 'The executor is ordinary code.') },
      { q: L('Какво да направи изпълнителят, когато стъпка се провали?', 'What should the executor do when a step fails?'), options: [L('Да продължи със следващата', 'Carry on with the next one'), L('Да спре и докладва (или да препланира)', 'Stop and report (or re-plan)'), L('Да повтаря безкрайно', 'Retry forever'), L('Да изтрие плана тихо', 'Silently delete the plan')], answer: 1, explain: L('Следващите стъпки зависят от грешния резултат.', 'Later steps depend on the failed result.') },
      { q: L('Защо ReAct агентът има лимит на стъпките?', 'Why does a ReAct agent have a step limit?'), options: [L('Изискване на Python', 'Python requires it'), L('Може да се лута или зацикли и да харчи пари', 'It may wander or loop and spend money'), L('За красота', 'For looks'), L('За да е по-точен', 'To be more accurate')], answer: 1, explain: L('Всяка стъпка е извикване на модела.', 'Every step is a model call.') }
    ],
    challenge: {
      task: L(md`Напиши изпълнител на план \`execute_plan(plan, tools)\`:
- \`plan\` е списък от стъпки \`{'tool': име, 'args': {...}}\`.
- Аргумент от вида \`'$N'\` (низ, започващ с \`$\`) се заменя с **резултата от стъпка N**.
- Връща **списък с резултатите** от всички стъпки.
- Ако инструментът не съществува или хвърли изключение → добави низ, започващ с \`'Грешка:'\`, и **спри** (без следващите стъпки).`, md`Write a plan executor \`execute_plan(plan, tools)\`:
- \`plan\` is a list of steps \`{'tool': name, 'args': {...}}\`.
- An argument of the form \`'$N'\` (a string starting with \`$\`) is replaced by **the result of step N**.
- Return **the list of results** of all steps.
- If the tool does not exist or raises an exception → append a string starting with \`'Error:'\` and **stop** (skip the remaining steps).`),
      starter: py`TOOLS = {
    'add': lambda a, b: a + b,
    'double': lambda x: 2 * x,
    'div': lambda a, b: a / b,
}

def execute_plan(plan, tools):
    results = []
    return results

plan = [{'tool': 'add', 'args': {'a': 2, 'b': 3}},
        {'tool': 'double', 'args': {'x': '$0'}},
        {'tool': 'add', 'args': {'a': '$0', 'b': '$1'}}]
print(execute_plan(plan, TOOLS))`,
      solution: L(py`TOOLS = {
    'add': lambda a, b: a + b,
    'double': lambda x: 2 * x,
    'div': lambda a, b: a / b,
}

def execute_plan(plan, tools):
    results = []
    for step in plan:
        name = step['tool']
        if name not in tools:
            results.append(f'Грешка: непознат инструмент {name}')
            break
        args = {}
        for k, v in step.get('args', {}).items():
            if isinstance(v, str) and v.startswith('$'):
                v = results[int(v[1:])]
            args[k] = v
        try:
            results.append(tools[name](**args))
        except Exception as e:
            results.append(f'Грешка: {e}')
            break
    return results

plan = [{'tool': 'add', 'args': {'a': 2, 'b': 3}},
        {'tool': 'double', 'args': {'x': '$0'}},
        {'tool': 'add', 'args': {'a': '$0', 'b': '$1'}}]
print(execute_plan(plan, TOOLS))`, py`TOOLS = {
    'add': lambda a, b: a + b,
    'double': lambda x: 2 * x,
    'div': lambda a, b: a / b,
}

def execute_plan(plan, tools):
    results = []
    for step in plan:
        name = step['tool']
        if name not in tools:
            results.append(f'Error: unknown tool {name}')
            break
        args = {}
        for k, v in step.get('args', {}).items():
            if isinstance(v, str) and v.startswith('$'):
                v = results[int(v[1:])]
            args[k] = v
        try:
            results.append(tools[name](**args))
        except Exception as e:
            results.append(f'Error: {e}')
            break
    return results

plan = [{'tool': 'add', 'args': {'a': 2, 'b': 3}},
        {'tool': 'double', 'args': {'x': '$0'}},
        {'tool': 'add', 'args': {'a': '$0', 'b': '$1'}}]
print(execute_plan(plan, TOOLS))`),
      hints: [L("Ако v е низ и v.startswith('$') → v = results[int(v[1:])].", "If v is a string and v.startswith('$') → v = results[int(v[1:])]."), L('След съобщението за грешка — break.', 'After the error message — break.')],
      tests: [
        { name: L('верига', 'chain'), code: py`assert execute_plan([{'tool': 'add', 'args': {'a': 2, 'b': 3}}, {'tool': 'double', 'args': {'x': '$0'}}, {'tool': 'add', 'args': {'a': '$0', 'b': '$1'}}], TOOLS) == [5, 10, 15]` },
        { name: L('непознат инструмент', 'unknown tool'), code: py`r = execute_plan([{'tool': 'add', 'args': {'a': 1, 'b': 1}}, {'tool': 'fly', 'args': {}}, {'tool': 'double', 'args': {'x': 1}}], TOOLS); assert len(r) == 2 and r[0] == 2 and r[1].startswith(('Грешка:', 'Error:')), r` },
        { name: L('изключение спира плана', 'exception stops the plan'), code: py`r = execute_plan([{'tool': 'div', 'args': {'a': 1, 'b': 0}}, {'tool': 'double', 'args': {'x': 2}}], TOOLS); assert len(r) == 1 and r[0].startswith(('Грешка:', 'Error:')), r` },
        { name: L('празен план', 'empty plan'), code: py`assert execute_plan([], TOOLS) == []` }
      ]
    }
  },
  {
    after: 'planning',
    id: 'agent-eval',
    title: L('Изпитът на агента', 'Putting the agent to the test'),
    emoji: '🧪',
    xp: 110,
    source: L('Gaurav, гл. 11 (§11.1 „Why agents are hard to test“, §11.2 слоеве на тестване: unit тестове за инструменти, тестове на цикъла с фалшив модел, оценки от край до край)', 'Gaurav, ch. 11 (§11.1 “Why agents are hard to test”, §11.2 testing layers: unit tests for tools, loop tests with a fake model, end-to-end evaluations)'),
    theory: L(md`
Обикновената функция при един и същ вход дава един и същ изход — лесно се тества. Агентът е **недетерминиран**: езиковият модел може да отговори различно всеки път, да избере друг инструмент или различен брой стъпки. Как тогава знаеш, че работи — и че утрешната промяна в промпта не е счупила нещо? Gaurav предлага **слоеве на тестване** (§11.2), като пирамида.

### 1. Unit тестове за инструментите
Инструментите са обикновен Python код — тествай ги като такъв, **без модел**: правилен резултат, гранични случаи, **опасни входове**. Например калкулаторът трябва да върне „Грешка…“, а не да изпълни \`__import__('os')…\`. Бързи, безплатни, детерминирани — пускай ги при всяка промяна.

### 2. Тестове на цикъла с фалшив модел
Замени истинския модел с **тестов двойник** (fake / mock), който връща предварително зададени отговори:
~~~
fake = ScriptedModel(['{"tool": "calc", "args": ...}', 'Отговорът е 42'])
assert run_agent(fake, 'колко е 6·7?') == 'Отговорът е 42'
~~~
Така проверяваш **логиката на цикъла**: правилно ли се извикват инструментите, обработват ли се грешки и непознати инструменти, спира ли агентът при лимита на стъпките.

### 3. Оценки (evals) от край до край
С истинския модел, върху **набор от случаи** — вход и очакване (или функция-проверка). Резултатът е **процент успех**, не просто „мина/не мина“. Пускаш ги при смяна на модела или промпта и сравняваш. Проверката може да е:
- точно съвпадение или „съдържа ли“ ключова дума;
- правило (валиден JSON? извикан ли е правилният инструмент?);
- **модел-съдия** (LLM-as-a-judge) за свободен текст — полезно, но самото то трябва да се проверява.

### Какво още да следиш
- **Регресии**: всеки открит бъг става нов тестов случай.
- **Цена и стъпки**: колко токена и извиквания струва задача.
- **Безопасност**: опити за prompt injection в тестовия набор.
- Пускай недетерминираните оценки **няколко пъти** и гледай средното.

### Научи повече
- [Anthropic — Define your success criteria / create evals](https://docs.claude.com/en/docs/test-and-evaluate/develop-tests)
- [OpenAI Evals (GitHub)](https://github.com/openai/evals)
- [unittest.mock](https://docs.python.org/3/library/unittest.mock.html)
`, md`
An ordinary function gives the same output for the same input — easy to test. An agent is **non-deterministic**: the language model may answer differently each time, choose another tool or a different number of steps. So how do you know it works — and that tomorrow’s prompt change hasn’t broken something? Gaurav proposes **testing layers** (§11.2), like a pyramid.

### 1. Unit tests for tools
Tools are ordinary Python code — test them as such, **without a model**: correct results, edge cases, **dangerous inputs**. For example, the calculator must return “Error…” rather than run \`__import__('os')…\`. Fast, free, deterministic — run them on every change.

### 2. Loop tests with a fake model
Replace the real model with a **test double** (fake / mock) that returns predefined replies:
~~~
fake = ScriptedModel(['{"tool": "calc", "args": ...}', 'The answer is 42'])
assert run_agent(fake, 'what is 6·7?') == 'The answer is 42'
~~~
This checks the **loop logic**: are tools called correctly, are errors and unknown tools handled, does the agent stop at the step limit.

### 3. End-to-end evaluations (evals)
With the real model, over a **set of cases** — an input and an expectation (or a check function). The result is a **success rate**, not just pass/fail. Run them when the model or prompt changes and compare. A check can be:
- an exact match, or “does it contain” a keyword;
- a rule (valid JSON? was the right tool called?);
- a **model judge** (LLM-as-a-judge) for free text — useful, but itself needs checking.

### What else to track
- **Regressions**: every bug found becomes a new test case.
- **Cost and steps**: how many tokens and calls a task costs.
- **Safety**: prompt-injection attempts in the test set.
- Run non-deterministic evals **several times** and look at the average.

### Learn more
- [Anthropic — Define your success criteria / create evals](https://docs.claude.com/en/docs/test-and-evaluate/develop-tests)
- [OpenAI Evals (GitHub)](https://github.com/openai/evals)
- [unittest.mock](https://docs.python.org/3/library/unittest.mock.html)
`),
    example: {
      code: L(py`import json

class ScriptedModel:
    """Фалшив модел: връща отговорите по ред и помни какво е видял."""
    def __init__(self, replies):
        self.replies = list(replies)
        self.seen = []
    def __call__(self, messages):
        self.seen.append(messages[-1])
        return self.replies.pop(0)

def run_agent(model, task, tools, max_steps=5):
    messages = [task]
    for _ in range(max_steps):
        reply = model(messages)
        try:
            call = json.loads(reply)
        except ValueError:
            return reply                       # обикновен текст = краен отговор
        fn = tools.get(call['tool'])
        result = fn(**call['args']) if fn else f'Грешка: непознат инструмент {call["tool"]}'
        messages.append(str(result))
    return 'Спрях: твърде много стъпки'

tools = {'mul': lambda a, b: a * b}

# Слой 2: тестове на цикъла
m = ScriptedModel(['{"tool": "mul", "args": {"a": 6, "b": 7}}', 'Отговорът е 42'])
assert run_agent(m, 'колко е 6·7?', tools) == 'Отговорът е 42' and m.seen[-1] == '42'
m = ScriptedModel(['{"tool": "fly", "args": {}}', 'Не мога'])
assert run_agent(m, 'полети', tools) == 'Не мога' and m.seen[-1].startswith('Грешка')
m = ScriptedModel(['{"tool": "mul", "args": {"a": 1, "b": 1}}'] * 10)
assert run_agent(m, 'зацикли', tools) == 'Спрях: твърде много стъпки'
print('✅ всички тестове на цикъла минаха')

# Слой 3: мини-оценка с процент успех
cases = [('6·7', '42'), ('2·2', '4'), ('3·3', '9')]
ok = 0
for q, expected in cases:
    a, b = map(int, q.split('·'))
    fake = ScriptedModel([json.dumps({'tool': 'mul', 'args': {'a': a, 'b': b}}), f'= {a * b}'])
    ok += expected in run_agent(fake, q, tools)
print(f'Оценка: {ok}/{len(cases)} = {ok / len(cases):.0%}')`, py`import json

class ScriptedModel:
    """A fake model: returns its replies in order and remembers what it saw."""
    def __init__(self, replies):
        self.replies = list(replies)
        self.seen = []
    def __call__(self, messages):
        self.seen.append(messages[-1])
        return self.replies.pop(0)

def run_agent(model, task, tools, max_steps=5):
    messages = [task]
    for _ in range(max_steps):
        reply = model(messages)
        try:
            call = json.loads(reply)
        except ValueError:
            return reply                       # plain text = final answer
        fn = tools.get(call['tool'])
        result = fn(**call['args']) if fn else f'Error: unknown tool {call["tool"]}'
        messages.append(str(result))
    return 'Stopped: too many steps'

tools = {'mul': lambda a, b: a * b}

# Layer 2: loop tests
m = ScriptedModel(['{"tool": "mul", "args": {"a": 6, "b": 7}}', 'The answer is 42'])
assert run_agent(m, 'what is 6·7?', tools) == 'The answer is 42' and m.seen[-1] == '42'
m = ScriptedModel(['{"tool": "fly", "args": {}}', 'I cannot'])
assert run_agent(m, 'fly', tools) == 'I cannot' and m.seen[-1].startswith('Error')
m = ScriptedModel(['{"tool": "mul", "args": {"a": 1, "b": 1}}'] * 10)
assert run_agent(m, 'loop', tools) == 'Stopped: too many steps'
print('✅ all loop tests passed')

# Layer 3: a mini evaluation with a success rate
cases = [('6·7', '42'), ('2·2', '4'), ('3·3', '9')]
ok = 0
for q, expected in cases:
    a, b = map(int, q.split('·'))
    fake = ScriptedModel([json.dumps({'tool': 'mul', 'args': {'a': a, 'b': b}}), f'= {a * b}'])
    ok += expected in run_agent(fake, q, tools)
print(f'Evaluation: {ok}/{len(cases)} = {ok / len(cases):.0%}')`)
    },
    quiz: [
      { q: L('Защо агентите са трудни за тестване?', 'Why are agents hard to test?'), options: [L('Пишат се на Python', 'They are written in Python'), L('Моделът е недетерминиран', 'The model is non-deterministic'), L('Нямат функции', 'They have no functions'), L('Тестовете са забранени', 'Tests are forbidden')], answer: 1, explain: L('Един и същ вход може да даде различен път и отговор.', 'The same input may give a different path and answer.') },
      { q: L('За какво служи фалшивият (scripted) модел?', 'What is a fake (scripted) model for?'), options: [L('Да замени модела в продукция', 'To replace the model in production'), L('Да тества логиката на цикъла детерминирано', 'To test the loop logic deterministically'), L('Да е по-умен', 'To be smarter'), L('Да пести токени в продукция', 'To save tokens in production')], answer: 1, explain: L('Отговорите са зададени предварително.', 'Its replies are predefined.') },
      { q: L('Какво връща една оценка (eval) от край до край?', 'What does an end-to-end eval return?'), options: [L('Само „мина/не мина“', 'Just pass/fail'), L('Процент успех върху набор от случаи', 'A success rate over a set of cases'), L('Кода на модела', 'The model’s code'), L('Нищо', 'Nothing')], answer: 1, explain: L('И се сравнява между версии.', 'And it is compared between versions.') },
      { q: L('Какво става с открит бъг?', 'What happens to a bug once found?'), options: [L('Забравя се', 'It is forgotten'), L('Става нов тестов случай (регресия)', 'It becomes a new test case (regression)'), L('Изтрива се моделът', 'The model is deleted'), L('Нищо', 'Nothing')], answer: 1, explain: L('Така не се връща незабелязано.', 'So it can’t come back unnoticed.') }
    ],
    challenge: {
      task: L(md`Напиши \`run_eval(agent, cases)\` — мини-рамка за оценки:
- \`agent\` е функция \`agent(вход) → текст\`;
- \`cases\` е списък от \`{'input': ..., 'expect': ...}\`;
- случай **минава**, ако \`expect\` се съдържа в отговора, **без значение от главни/малки букви**;
- ако агентът хвърли изключение, случаят **не минава** (но оценката продължава).

Върни речник \`{'passed': брой, 'total': брой, 'score': passed / total, 'failed': [входовете на неуспешните]}\`. При празен списък \`score\` е \`0.0\`.`, md`Write \`run_eval(agent, cases)\` — a mini evaluation framework:
- \`agent\` is a function \`agent(input) → text\`;
- \`cases\` is a list of \`{'input': ..., 'expect': ...}\`;
- a case **passes** if \`expect\` is contained in the answer, **case-insensitively**;
- if the agent raises an exception the case **fails** (but the evaluation continues).

Return a dict \`{'passed': count, 'total': count, 'score': passed / total, 'failed': [inputs of the failed cases]}\`. For an empty list \`score\` is \`0.0\`.`),
      starter: py`def run_eval(agent, cases):
    return {'passed': 0, 'total': 0, 'score': 0.0, 'failed': []}

def toy_agent(q):
    if q == 'boom':
        raise RuntimeError('crash')
    return {'capital of France?': 'It is PARIS.', '2+2?': 'four'}.get(q, 'no idea')

cases = [{'input': 'capital of France?', 'expect': 'paris'},
         {'input': '2+2?', 'expect': '4'},
         {'input': 'boom', 'expect': 'x'}]
print(run_eval(toy_agent, cases))`,
      solution: py`def run_eval(agent, cases):
    passed, failed = 0, []
    for case in cases:
        try:
            ok = str(case['expect']).lower() in str(agent(case['input'])).lower()
        except Exception:
            ok = False
        if ok:
            passed += 1
        else:
            failed.append(case['input'])
    total = len(cases)
    return {'passed': passed, 'total': total, 'score': passed / total if total else 0.0, 'failed': failed}

def toy_agent(q):
    if q == 'boom':
        raise RuntimeError('crash')
    return {'capital of France?': 'It is PARIS.', '2+2?': 'four'}.get(q, 'no idea')

cases = [{'input': 'capital of France?', 'expect': 'paris'},
         {'input': '2+2?', 'expect': '4'},
         {'input': 'boom', 'expect': 'x'}]
print(run_eval(toy_agent, cases))`,
      hints: [L('Сравнявай str(expect).lower() in str(answer).lower().', 'Compare str(expect).lower() in str(answer).lower().'), L('Обвий извикването на агента в try/except Exception.', 'Wrap the agent call in try/except Exception.')],
      tests: [
        { name: L('пример', 'example'), code: py`r = run_eval(toy_agent, cases); assert r['passed'] == 1 and r['total'] == 3 and r['failed'] == ['2+2?', 'boom'], r` },
        { name: 'score', code: py`assert abs(run_eval(toy_agent, cases)['score'] - 1/3) < 1e-12` },
        { name: L('главни/малки букви', 'case-insensitive'), code: py`assert run_eval(lambda q: 'HELLO world', [{'input': 'a', 'expect': 'hello WORLD'}])['passed'] == 1` },
        { name: L('празен набор', 'empty set'), code: py`assert run_eval(toy_agent, []) == {'passed': 0, 'total': 0, 'score': 0.0, 'failed': []}` }
      ]
    }
  },
  {
    after: 'perceptron',
    id: 'xor-network',
    title: L('БОС: Скритият слой', 'BOSS: The hidden layer'),
    emoji: '🕸️',
    boss: true,
    xp: 200,
    source: L('Tuckfield, гл. 6 (невронни мрежи); McIntyre, гл. 8 „Machine Learning from Scratch“ (Gradient Descent); Rumelhart, Hinton, Williams (1986) — backpropagation', 'Tuckfield, ch. 6 (neural networks); McIntyre, ch. 8 “Machine Learning from Scratch” (Gradient Descent); Rumelhart, Hinton, Williams (1986) — backpropagation'),
    theory: L(md`
### Проблемът XOR
Перцептронът чертае **една права линия**. XOR („изключващо или“: 1, ако точно един вход е 1) има точки (0,1) и (1,0) от едната страна, а (0,0) и (1,1) — от другата, **по диагонал**. Никоя права не ги разделя. Минский и Пейпърт показват това през 1969 г. и интересът към невронните мрежи замира за години.

### Решението: скрит слой
Сложи между входа и изхода **скрит слой** от няколко неврона. Всеки скрит неврон чертае своя линия, а изходният ги **комбинира**. За XOR стигат два: единият научава „ИЛИ“, другият „НЕ-И“, а изходът — „И“ на двата. Мрежа с поне един скрит слой и нелинейна активация може да приближи **всяка** непрекъсната функция (*универсална апроксимационна теорема*).

### Гладка активация: сигмоида
Стъпаловидната функция няма полезна производна, затова ползваме **сигмоида**:
~~~
σ(z) = 1 / (1 + e⁻ᶻ)        σ'(z) = σ(z) · (1 − σ(z))
~~~
Изходът е между 0 и 1 — може да се чете като вероятност (точно като логистичната регресия).

### Обучение: обратно разпространение (backpropagation)
Целта е да намалим грешката \`E = ½(out − y)²\` с **градиентно спускане** (Планината на числата!). Трудното е: колко е виновно всяко тегло, особено в скрития слой? Отговорът е **верижното правило** — грешката се разпространява **назад** слой по слой (Rumelhart, Hinton, Williams, 1986):
~~~
δ_out = (out − y) · out · (1 − out)                 ← грешка на изхода
δ_hⱼ  = δ_out · W2ⱼ · hⱼ · (1 − hⱼ)                  ← дял на скрития неврон j
W2ⱼ  ← W2ⱼ  − lr · δ_out · hⱼ          b2 ← b2 − lr · δ_out
W1ⱼᵢ ← W1ⱼᵢ − lr · δ_hⱼ · xᵢ           b1ⱼ ← b1ⱼ − lr · δ_hⱼ
~~~
Внимание: \`δ_hⱼ\` се смята със **старото** \`W2ⱼ\` — преди да го обновиш.

### Защо началните тегла са случайни
Ако всички тегла започнат от 0, всички скрити неврони получават **еднакви** градиенти и остават еднакви завинаги — скритият слой се държи като един неврон. Малките случайни стойности **нарушават симетрията**.

Това е същото обучение, което стои зад съвременните дълбоки мрежи — само с милиарди тегла, повече слоеве и библиотеки като PyTorch, които смятат градиентите автоматично.

### Научи повече
- [3Blue1Brown — What is backpropagation really doing?](https://www.3blue1brown.com/lessons/backpropagation)
- [TensorFlow Playground — обучи мрежа в браузъра](https://playground.tensorflow.org/)
- [Backpropagation (Wikipedia)](https://en.wikipedia.org/wiki/Backpropagation)
`, md`
### The XOR problem
A perceptron draws **one straight line**. XOR (“exclusive or”: 1 if exactly one input is 1) has the points (0,1) and (1,0) on one side and (0,0) and (1,1) on the other, **diagonally**. No line separates them. Minsky and Papert showed this in 1969, and interest in neural networks faded for years.

### The solution: a hidden layer
Put a **hidden layer** of a few neurons between input and output. Each hidden neuron draws its own line, and the output neuron **combines** them. For XOR two are enough: one learns “OR”, the other “NAND”, and the output learns the “AND” of both. A network with at least one hidden layer and a non-linear activation can approximate **any** continuous function (*the universal approximation theorem*).

### A smooth activation: the sigmoid
The step function has no useful derivative, so we use the **sigmoid**:
~~~
σ(z) = 1 / (1 + e⁻ᶻ)        σ'(z) = σ(z) · (1 − σ(z))
~~~
The output lies between 0 and 1 — it can be read as a probability (just like logistic regression).

### Training: backpropagation
The aim is to reduce the error \`E = ½(out − y)²\` with **gradient descent** (Number Mountain!). The hard part: how much is each weight to blame, especially in the hidden layer? The answer is the **chain rule** — the error propagates **backwards** layer by layer (Rumelhart, Hinton, Williams, 1986):
~~~
δ_out = (out − y) · out · (1 − out)                 ← output error
δ_hⱼ  = δ_out · W2ⱼ · hⱼ · (1 − hⱼ)                  ← share of hidden neuron j
W2ⱼ  ← W2ⱼ  − lr · δ_out · hⱼ          b2 ← b2 − lr · δ_out
W1ⱼᵢ ← W1ⱼᵢ − lr · δ_hⱼ · xᵢ           b1ⱼ ← b1ⱼ − lr · δ_hⱼ
~~~
Careful: \`δ_hⱼ\` uses the **old** \`W2ⱼ\` — compute it before you update.

### Why the starting weights are random
If all weights start at 0, every hidden neuron gets **identical** gradients and they stay identical forever — the hidden layer behaves like a single neuron. Small random values **break the symmetry**.

This is the same training that powers modern deep networks — just with billions of weights, more layers, and libraries like PyTorch that compute gradients automatically.

### Learn more
- [3Blue1Brown — What is backpropagation really doing?](https://www.3blue1brown.com/lessons/backpropagation)
- [TensorFlow Playground — train a network in the browser](https://playground.tensorflow.org/)
- [Backpropagation (Wikipedia)](https://en.wikipedia.org/wiki/Backpropagation)
`),
    example: {
      code: L(py`import math

sig = lambda z: 1 / (1 + math.exp(-z))

# Тегла, подбрани на ръка: скрит неврон 1 ≈ ИЛИ, скрит неврон 2 ≈ НЕ-И, изход ≈ И
W1 = [[20, 20], [-20, -20]]
b1 = [-10, 30]
W2 = [20, 20]
b2 = -30

def forward(x):
    h = [sig(w[0] * x[0] + w[1] * x[1] + b) for w, b in zip(W1, b1)]
    return h, sig(W2[0] * h[0] + W2[1] * h[1] + b2)

print(' x1 x2 | ИЛИ  НЕ-И | XOR')
for x in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    h, out = forward(x)
    print(f'  {x[0]}  {x[1]} | {h[0]:.2f} {h[1]:.2f}  | {out:.3f}')

# Перцептрон (една права) не може: опитай всички „прости“ тегла
import itertools
ok = any(all((a * x1 + b * x2 + c > 0) == bool(x1 ^ x2) for x1, x2 in itertools.product([0, 1], repeat=2))
         for a, b, c in itertools.product(range(-3, 4), repeat=3))
print('Една права решава XOR?', ok)`, py`import math

sig = lambda z: 1 / (1 + math.exp(-z))

# Hand-picked weights: hidden neuron 1 ≈ OR, hidden neuron 2 ≈ NAND, output ≈ AND
W1 = [[20, 20], [-20, -20]]
b1 = [-10, 30]
W2 = [20, 20]
b2 = -30

def forward(x):
    h = [sig(w[0] * x[0] + w[1] * x[1] + b) for w, b in zip(W1, b1)]
    return h, sig(W2[0] * h[0] + W2[1] * h[1] + b2)

print(' x1 x2 |  OR  NAND | XOR')
for x in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    h, out = forward(x)
    print(f'  {x[0]}  {x[1]} | {h[0]:.2f} {h[1]:.2f}  | {out:.3f}')

# A perceptron (one line) can't: try every “simple” weight
import itertools
ok = any(all((a * x1 + b * x2 + c > 0) == bool(x1 ^ x2) for x1, x2 in itertools.product([0, 1], repeat=2))
         for a, b, c in itertools.product(range(-3, 4), repeat=3))
print('Can one line solve XOR?', ok)`)
    },
    quiz: [
      { q: L('Защо перцептронът не може да научи XOR?', 'Why can’t a perceptron learn XOR?'), options: [L('Твърде малко данни', 'Too little data'), L('Класовете не се разделят с една права', 'The classes can’t be separated by one line'), L('Липсва bias', 'There is no bias'), L('Python е бавен', 'Python is slow')], answer: 1, explain: L('XOR не е линейно разделим.', 'XOR is not linearly separable.') },
      { q: L('Какво е σ\u2032(z) за сигмоидата?', 'What is σ\u2032(z) for the sigmoid?'), options: ['σ(z)²', 'σ(z)·(1 − σ(z))', '1 − σ(z)', 'e⁻ᶻ'], answer: 1, explain: L('Затова в δ има множители out·(1 − out) и h·(1 − h).', 'That’s why δ contains out·(1 − out) and h·(1 − h).') },
      { q: L('Какво използва backpropagation, за да намери вината на скритите тегла?', 'What does backpropagation use to assign blame to hidden weights?'), options: [L('Верижното правило', 'The chain rule'), L('Случайно търсене', 'Random search'), L('Сортиране', 'Sorting'), L('Интеграли', 'Integrals')], answer: 0, explain: L('Производната се разпространява назад слой по слой.', 'The derivative is passed backwards layer by layer.') },
      { q: L('Какво става, ако всички тегла започнат от 0?', 'What happens if all weights start at 0?'), options: [L('Учи по-бързо', 'It learns faster'), L('Скритите неврони остават еднакви', 'The hidden neurons stay identical'), L('Python дава грешка', 'Python raises an error'), L('Нищо особено', 'Nothing special')], answer: 1, explain: L('Симетрията не се нарушава — нужно е случайно начало.', 'The symmetry is never broken — a random start is needed.') }
    ],
    challenge: {
      task: L(md`Победи XOR! Довърши \`train(data, hidden=4, epochs=4000, lr=0.5, seed=1)\`:
- \`init\` и \`forward\` са готови; \`forward(p, x)\` връща \`(h, out)\`.
- За всяка епоха и всеки пример \`(x, y)\`: направи прав пас, сметни \`δ_out\` и \`δ_h\` и обнови **всички** тегла по формулите от теорията.
- Върни параметрите \`p\`.

\`predict(p, x)\` трябва да дава < 0.5 за (0,0) и (1,1) и > 0.5 за (0,1) и (1,0). Без numpy — чист Python.`, md`Defeat XOR! Finish \`train(data, hidden=4, epochs=4000, lr=0.5, seed=1)\`:
- \`init\` and \`forward\` are done; \`forward(p, x)\` returns \`(h, out)\`.
- For each epoch and each example \`(x, y)\`: do a forward pass, compute \`δ_out\` and \`δ_h\` and update **all** the weights using the formulas from the theory.
- Return the parameters \`p\`.

\`predict(p, x)\` must give < 0.5 for (0,0) and (1,1) and > 0.5 for (0,1) and (1,0). No numpy — pure Python.`),
      starter: py`import math, random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def init(hidden, seed):
    rng = random.Random(seed)
    return {'W1': [[rng.uniform(-1, 1), rng.uniform(-1, 1)] for _ in range(hidden)],
            'b1': [rng.uniform(-1, 1) for _ in range(hidden)],
            'W2': [rng.uniform(-1, 1) for _ in range(hidden)],
            'b2': rng.uniform(-1, 1)}

def forward(p, x):
    h = [sigmoid(w[0] * x[0] + w[1] * x[1] + b) for w, b in zip(p['W1'], p['b1'])]
    out = sigmoid(sum(v * hi for v, hi in zip(p['W2'], h)) + p['b2'])
    return h, out

def predict(p, x):
    return forward(p, x)[1]

def train(data, hidden=4, epochs=4000, lr=0.5, seed=1):
    p = init(hidden, seed)
    for _ in range(epochs):
        for x, y in data:
            h, out = forward(p, x)
            # TODO: δ_out, δ_h → W2, b2, W1, b1
    return p

XOR = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
p = train(XOR)
for x, y in XOR:
    print(x, y, round(predict(p, x), 3))`,
      solution: py`import math, random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def init(hidden, seed):
    rng = random.Random(seed)
    return {'W1': [[rng.uniform(-1, 1), rng.uniform(-1, 1)] for _ in range(hidden)],
            'b1': [rng.uniform(-1, 1) for _ in range(hidden)],
            'W2': [rng.uniform(-1, 1) for _ in range(hidden)],
            'b2': rng.uniform(-1, 1)}

def forward(p, x):
    h = [sigmoid(w[0] * x[0] + w[1] * x[1] + b) for w, b in zip(p['W1'], p['b1'])]
    out = sigmoid(sum(v * hi for v, hi in zip(p['W2'], h)) + p['b2'])
    return h, out

def predict(p, x):
    return forward(p, x)[1]

def train(data, hidden=4, epochs=4000, lr=0.5, seed=1):
    p = init(hidden, seed)
    for _ in range(epochs):
        for x, y in data:
            h, out = forward(p, x)
            d_out = (out - y) * out * (1 - out)
            for j in range(hidden):
                d_h = d_out * p['W2'][j] * h[j] * (1 - h[j])
                p['W2'][j] -= lr * d_out * h[j]
                p['W1'][j][0] -= lr * d_h * x[0]
                p['W1'][j][1] -= lr * d_h * x[1]
                p['b1'][j] -= lr * d_h
            p['b2'] -= lr * d_out
    return p

XOR = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
p = train(XOR)
for x, y in XOR:
    print(x, y, round(predict(p, x), 3))`,
      hints: [L('d_out = (out - y) * out * (1 - out)', 'd_out = (out - y) * out * (1 - out)'), L("За всеки скрит неврон j: d_h = d_out * p['W2'][j] * h[j] * (1 - h[j]) — сметни го ПРЕДИ да промениш W2[j].", "For each hidden neuron j: d_h = d_out * p['W2'][j] * h[j] * (1 - h[j]) — compute it BEFORE changing W2[j]."), L("После: W2[j] -= lr*d_out*h[j]; W1[j][i] -= lr*d_h*x[i]; b1[j] -= lr*d_h; и накрая b2 -= lr*d_out.", "Then: W2[j] -= lr*d_out*h[j]; W1[j][i] -= lr*d_h*x[i]; b1[j] -= lr*d_h; and finally b2 -= lr*d_out.")],
      tests: [
        { name: 'XOR', code: py`p = train(XOR); assert all((predict(p, x) > 0.5) == bool(y) for x, y in XOR), [round(predict(p, x), 2) for x, _ in XOR]` },
        { name: L('увереност', 'confidence'), code: py`p = train(XOR); assert all(abs(predict(p, x) - y) < 0.2 for x, y in XOR), [round(predict(p, x), 2) for x, _ in XOR]` },
        { name: L('друго семе', 'another seed'), code: py`p = train(XOR, seed=5); assert all((predict(p, x) > 0.5) == bool(y) for x, y in XOR)` },
        { name: L('учи и И (AND)', 'learns AND too'), code: py`A = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]; p = train(A, epochs=2000); assert all((predict(p, x) > 0.5) == bool(y) for x, y in A)` }
      ]
    }
  }
]
