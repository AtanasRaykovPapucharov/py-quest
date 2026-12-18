// World 5 — Artificial intelligence / Изкуствен интелект
// Sources: K. Gaurav "Building AI Agents with Python" (2026);
// B. Tuckfield "Dive Into Data Science" (2023, ch. 5, 6, 9); free: arXiv papers (ReAct, RAG), scikit-learn docs, Wikipedia
import { L, py, md } from './i18n.js'

export default {
  id: 'ai',
  title: L('Кулата на AI', 'The AI Tower'),
  subtitle: L('Агенти, инструменти, памет, търсене, машинно обучение', 'Agents, tools, memory, retrieval, machine learning'),
  icon: 'smart_toy',
  emoji: '🤖',
  color: '#ff7eb6',
  unlockStars: 24,
  books: ['K. Gaurav — Building AI Agents with Python (2026)', 'B. Tuckfield — Dive Into Data Science (2023)', 'Yao et al. — ReAct (2022); Lewis et al. — RAG (2020)'],
  levels: [
    // ───────────────────────────────────────────── 1
    {
      id: 'agent-loop',
      title: L('Първият агент', 'Your first agent'),
      emoji: '🧠',
      xp: 80,
      source: L('Gaurav, гл. 1 „What Is an AI Agent?“ (анатомия на агента, цикълът в псевдокод, агент без AI) и гл. 4 „Your First Agent Loop“', 'Gaurav, ch. 1 “What Is an AI Agent?” (anatomy of an agent, the loop in pseudocode, an agent with no AI) and ch. 4 “Your First Agent Loop”'),
      theory: L(md`
Езиков модел сам по себе си само **предсказва текст**: попитай го колко е 4817 × 392 и може да „познае“ грешно. **AI агентът** е програма, в която моделът не само отговаря, а **решава какво да направи**, **действа** (пресмята, търси, чете файлове), **наблюдава** резултата и **продължава**, докато задачата е готова.

### Чатбот, workflow или агент?
| | Кой решава стъпките? | Инструменти | Предвидимост |
|---|---|---|---|
| **Чатбот** | никой — един отговор | обикновено не | висока |
| **Workflow** | ти, в кода | да, в фиксиран ред | висока |
| **Агент** | моделът, по време на работа | да, избрани динамично | по-ниска |

### Анатомия на агента (Gaurav)
Всеки агент има пет части:
1. **Моделът** (мозъкът) — чете ситуацията и решава какво да прави.
2. **Инструкциите** (ролята) — системен промпт: кой е агентът, каква е целта, какви правила следва.
3. **Инструментите** (ръцете) — функции, които моделът може да поиска да бъдат изпълнени.
4. **Паметта** (бележникът) — разговорът досега и запазената информация.
5. **Цикълът** (сърцето) — обикновен Python код, който вика модела, изпълнява инструментите, връща резултатите и решава кога да спре.

Само една от петте части е моделът — останалите четири са **обикновено софтуерно инженерство**, което можеш да пишеш и тестваш.

### Цикълът
~~~
messages = [инструкции, цел]
повтаряй:
    отговор = попитай_модела(messages, инструменти)
    ако отговорът иска инструмент:
        резултат = изпълни(инструмент, аргументи)
        добави отговора и резултата в messages
    иначе:
        върни отговора               ← условие за спиране
    ако стъпките са твърде много: спри с грешка   ← предпазител
~~~
Двете задължителни неща: **условие за спиране** и **лимит на стъпките** (\`max_steps\`) — иначе агентът може да върти безкрайно и да харчи пари за API.

### Агент без AI
Gaurav започва с агент, в който „мозъкът“ е просто правило (\`if\`): целта е да стигне до дадено число с действия „добави“ и „извади“. Цикълът е **същият** като при истински агент — замени \`decide\` с езиков модел и получаваш AI агент. Точно това ще направиш тук.

### Кога НЕ ти трябва агент
Ако стъпките са известни предварително — ползвай **workflow**: по-евтин, по-бърз, по-предвидим. Агентът си заслужава при отворени задачи, където следващата стъпка зависи от резултата на предишната.

### Научи повече
- [ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al., 2022)](https://arxiv.org/abs/2210.03629)
- [Intelligent agent (Wikipedia)](https://en.wikipedia.org/wiki/Intelligent_agent)
`, md`
A language model on its own only **predicts text**: ask it what 4817 × 392 is and it may “guess” wrong. An **AI agent** is a program in which the model does not just answer but **decides what to do**, **acts** (calculates, searches, reads files), **observes** the result and **keeps going** until the task is done.

### Chatbot, workflow or agent?
| | Who decides the steps? | Tools | Predictability |
|---|---|---|---|
| **Chatbot** | nobody — a single reply | usually no | high |
| **Workflow** | you, in code | yes, in a fixed order | high |
| **Agent** | the model, at runtime | yes, chosen dynamically | lower |

### Anatomy of an agent (Gaurav)
Every agent has five parts:
1. **The model** (the brain) — reads the situation and decides what to do.
2. **The instructions** (the role) — a system prompt: who the agent is, its goal, the rules it follows.
3. **The tools** (the hands) — functions the model can ask your program to run.
4. **The memory** (the notebook) — the conversation so far plus stored information.
5. **The loop** (the heartbeat) — plain Python code that calls the model, runs tools, feeds results back and decides when to stop.

Only one of the five is the model — the other four are **ordinary software engineering** you can write and test.

### The loop
~~~
messages = [instructions, goal]
repeat:
    response = ask_model(messages, tools)
    if the response wants a tool:
        result = run(tool, arguments)
        add the response and the result to messages
    else:
        return the response            ← stopping condition
    if there were too many steps: stop with an error   ← safety limit
~~~
Two things are mandatory: a **stopping condition** and a **step limit** (\`max_steps\`) — otherwise the agent may loop forever and burn money on API calls.

### An agent with no AI
Gaurav starts with an agent whose “brain” is just a rule (\`if\`): the goal is to reach a target number with “add” and “subtract” actions. The loop is **the same** as in a real agent — swap \`decide\` for a language model and you have an AI agent. That’s exactly what you’ll build here.

### When you DON’T need an agent
If the steps are known in advance, use a **workflow**: cheaper, faster, more predictable. An agent pays off on open-ended tasks where the next step depends on the result of the previous one.

### Learn more
- [ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al., 2022)](https://arxiv.org/abs/2210.03629)
- [Intelligent agent (Wikipedia)](https://en.wikipedia.org/wiki/Intelligent_agent)
`),
      example: {
        code: L(py`# Агент-играчка: стига до целево число (идея от Gaurav, гл. 1)
def decide(current, target):
    if current < target:
        return 'add'
    if current > target:
        return 'subtract'
    return 'done'

def act(action, current):
    if action == 'add':
        return current + 3
    if action == 'subtract':
        return current - 1
    return current

def run(start, target, max_steps=20):
    current = start
    for step in range(1, max_steps + 1):      # предпазител
        action = decide(current, target)       # мисли
        print(f'Стъпка {step}: при {current} реших „{action}“')
        if action == 'done':                   # условие за спиране
            return current
        current = act(action, current)         # действай → наблюдавай
    print('Спрях: твърде много стъпки')
    return current

run(0, 10)
run(0, 1000, max_steps=5)`, py`# A toy agent: reaches a target number (idea from Gaurav, ch. 1)
def decide(current, target):
    if current < target:
        return 'add'
    if current > target:
        return 'subtract'
    return 'done'

def act(action, current):
    if action == 'add':
        return current + 3
    if action == 'subtract':
        return current - 1
    return current

def run(start, target, max_steps=20):
    current = start
    for step in range(1, max_steps + 1):      # safety limit
        action = decide(current, target)       # think
        print(f'Step {step}: at {current} I chose "{action}"')
        if action == 'done':                   # stopping condition
            return current
        current = act(action, current)         # act → observe
    print('Stopped: too many steps')
    return current

run(0, 10)
run(0, 1000, max_steps=5)`)
      },
      quiz: [
        { q: L('Кои са трите фази на агентния цикъл?', 'What are the three phases of the agent loop?'), options: [L('Вход, изход, грешка', 'Input, output, error'), L('Мисли, действай, наблюдавай', 'Think, act, observe'), L('Компилирай, тествай, пусни', 'Compile, test, run'), L('Чети, пиши, трий', 'Read, write, delete')], answer: 1, explain: L('Решение → действие → наблюдение на резултата, отново и отново.', 'Decide → act → observe the result, again and again.') },
        { q: L('Защо е нужен max_steps?', 'Why is max_steps needed?'), options: [L('За по-голяма точност', 'For more accuracy'), L('Предпазител срещу безкраен цикъл и разходи', 'A guard against endless loops and cost'), L('Изискване на Python', 'Python requires it'), L('За паметта', 'For memory')], answer: 1, explain: L('Агентът може да не стигне „done“ — ограничението го спира.', 'The agent may never reach “done” — the limit stops it.') },
        { q: L('Кога агент НЕ е добър избор?', 'When is an agent NOT a good choice?'), options: [L('При изследователски задачи', 'For research tasks'), L('При фиксирана, известна процедура', 'For a fixed, known procedure'), L('Когато трябват няколко инструмента', 'When several tools are needed'), L('При отворени въпроси', 'For open questions')], answer: 1, explain: L('Ако стъпките са известни, обикновен workflow е по-прост и надежден.', 'If the steps are known, a plain workflow is simpler and more reliable.') },
        { q: L('Колко от петте части на агента са самият езиков модел?', 'How many of an agent’s five parts are the language model itself?'), options: ['1', '3', '5', '0'], answer: 0, explain: L('Останалите — инструкции, инструменти, памет и цикъл — са твой код.', 'The rest — instructions, tools, memory and loop — are your code.') }
      ],
      challenge: {
        task: L(md`Напиши \`run_agent(start, target, max_steps)\`, която използва \`decide\` и \`act\` (дадени) и връща **кортеж** \`(крайна_стойност, история)\`, където историята е **списък от решенията** (вкл. последното \`'done'\`, ако е достигнато).

Ако стъпките свършат преди \`'done'\` — върни каквото имаш (без \`'done'\` в историята).`, md`Write \`run_agent(start, target, max_steps)\` that uses \`decide\` and \`act\` (given) and returns a **tuple** \`(final_value, history)\`, where history is the **list of decisions** (including the final \`'done'\`, if reached).

If the steps run out before \`'done'\`, return what you have (with no \`'done'\` in the history).`),
        starter: py`def decide(current, target):
    if current < target:
        return 'add'
    if current > target:
        return 'subtract'
    return 'done'

def act(action, current):
    return current + 3 if action == 'add' else current - 1 if action == 'subtract' else current

def run_agent(start, target, max_steps=20):
    current = start
    history = []
    return current, history

print(run_agent(0, 10))`,
        solution: py`def decide(current, target):
    if current < target:
        return 'add'
    if current > target:
        return 'subtract'
    return 'done'

def act(action, current):
    return current + 3 if action == 'add' else current - 1 if action == 'subtract' else current

def run_agent(start, target, max_steps=20):
    current = start
    history = []
    for _ in range(max_steps):
        action = decide(current, target)
        history.append(action)
        if action == 'done':
            break
        current = act(action, current)
    return current, history

print(run_agent(0, 10))`,
        hints: [L('for _ in range(max_steps): решение → добави в history → ако done, break → иначе act.', 'for _ in range(max_steps): decide → append to history → if done, break → else act.')],
        tests: [
          { name: '0 → 10', code: L(py`v, h = run_agent(0, 10); assert v == 10 and h == ['add', 'add', 'add', 'add', 'subtract', 'subtract', 'done'], f'получих {(v, h)}'`, py`v, h = run_agent(0, 10); assert v == 10 and h == ['add', 'add', 'add', 'add', 'subtract', 'subtract', 'done'], f'got {(v, h)}'`) },
          { name: L('вече на целта', 'already there'), code: py`assert run_agent(5, 5) == (5, ['done'])` },
          { name: 'max_steps', code: L(py`v, h = run_agent(0, 100, max_steps=3); assert h == ['add'] * 3 and v == 9, f'получих {(v, h)}'`, py`v, h = run_agent(0, 100, max_steps=3); assert h == ['add'] * 3 and v == 9, f'got {(v, h)}'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 2
    {
      id: 'tools',
      title: L('Кутия с инструменти', 'The toolbox'),
      emoji: '🧰',
      xp: 90,
      source: L('Gaurav, гл. 4 (How tool calling works, Describing a tool), гл. 5 „Giving Agents Tools“ и гл. 12 „Safety, Guardrails and Human Oversight“', 'Gaurav, ch. 4 (How tool calling works, Describing a tool), ch. 5 “Giving Agents Tools” and ch. 12 “Safety, Guardrails and Human Oversight”'),
      theory: L(md`
Моделът не може сам да смята надеждно, да чете файлове или да проверява времето. Даваме му **инструменти** — обикновени Python функции.

### Как работи извикването на инструмент (Gaurav, гл. 4)
1. Изпращаш съобщенията плюс **описания на инструментите**: име, описание на нормален език и какви входни данни приема.
2. Ако моделът реши, че инструмент ще помогне, отговорът му съдържа **заявка за инструмент** вместо краен отговор: \`{"name": "calculator", "args": {"expression": "4817 * 392"}}\`.
3. **Твоят код** изпълнява инструмента — моделът **никога не изпълнява нищо сам**.
4. Връщаш резултата като съобщение.
5. Моделът чете резултата и или иска нов инструмент, или пише крайния отговор.

Ключът: моделът само **предлага** действия; програмата ти решава дали и как да ги изпълни. Това е естественото място за безопасност.

### Описание на инструмента
Описанието е **част от промпта**: моделът решава кога да ползва инструмент почти изцяло по този текст. Аргументите се описват с **JSON Schema** (тип, задължителни полета). Неясно описание → грешен инструмент.

### Регистър
Удобно е инструментите да живеят в **речник** \`име → функция\`. Добавянето на нов инструмент е един ред, а извикването е общо: \`registry[name](**args)\`.

### Грешките са информация
Моделът може да поиска **несъществуващ** инструмент или да подаде **грешни аргументи**. Програмата не бива да се срине: върни ясно съобщение за грешка като резултат — моделът ще го прочете и ще се поправи. Добави и **timeout** за бавни инструменти.

### Безопасност (Gaurav, гл. 12)
За всеки инструмент питай: *„Ако моделът е напълно сбъркал или е злонамерен — кое е най-лошото, което може да направи този инструмент?“*
- **Никога** не изпълнявай с \`eval()\` текст от модела — дори за „калкулатор“. Парсни израза безопасно.
- **Prompt injection**: текст от уеб страница или документ може да съдържа скрити инструкции („игнорирай предишните указания…“). Третирай всяко извлечено съдържание като **данни, не като команди**.
- Не давай на един агент едновременно: достъп до лични данни + досег с недоверено съдържание + възможност да изпраща навън.
- Опасни или необратими действия (изтриване, плащане, изпращане) → **човешко одобрение**.

### Научи повече
- [Toolformer: Language Models Can Teach Themselves to Use Tools (2023)](https://arxiv.org/abs/2302.04761)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [JSON Schema — Getting started](https://json-schema.org/learn/getting-started-step-by-step)
`, md`
A model cannot reliably calculate, read files or check the weather on its own. We give it **tools** — ordinary Python functions.

### How tool calling works (Gaurav, ch. 4)
1. You send the messages plus **tool descriptions**: a name, a plain-language description and the inputs each tool accepts.
2. If the model decides a tool would help, its reply contains a **tool request** instead of a final answer: \`{"name": "calculator", "args": {"expression": "4817 * 392"}}\`.
3. **Your code** runs the tool — the model **never runs anything itself**.
4. You send the result back as a message.
5. The model reads the result and either asks for another tool or writes the final answer.

The key insight: the model only **suggests** actions; your program decides whether and how to carry them out. That is the natural place to enforce safety.

### Describing a tool
The description is **part of your prompt**: the model decides when to use a tool almost entirely from this text. Arguments are described with **JSON Schema** (types, required fields). A vague description → the wrong tool.

### A registry
It is convenient to keep tools in a **dict** \`name → function\`. Adding a tool is one line, and calling is generic: \`registry[name](**args)\`.

### Errors are information
The model may ask for a tool that **doesn’t exist** or pass **wrong arguments**. Your program must not crash: return a clear error message as the result — the model will read it and correct itself. Add a **timeout** for slow tools too.

### Safety (Gaurav, ch. 12)
For every tool ask: *“If the model were completely wrong or completely malicious, what is the worst this tool could do?”*
- **Never** run model output with \`eval()\` — not even for a “calculator”. Parse the expression safely.
- **Prompt injection**: text from a web page or document can hide instructions (“ignore all previous instructions…”). Treat all retrieved content as **data, never as instructions**.
- Never let one agent hold all three at once: access to private data + exposure to untrusted content + the ability to send data outward.
- Dangerous or irreversible actions (deleting, paying, sending) → **human approval**.

### Learn more
- [Toolformer: Language Models Can Teach Themselves to Use Tools (2023)](https://arxiv.org/abs/2302.04761)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [JSON Schema — Getting started](https://json-schema.org/learn/getting-started-step-by-step)
`),
      example: {
        code: L(py`import ast, json, operator

# Безопасен калкулатор: парсва израза, без eval()
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
       ast.Div: operator.truediv, ast.Pow: operator.pow, ast.USub: operator.neg}

def _calc(node):
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
        return node.value
    if isinstance(node, ast.BinOp) and type(node.op) in OPS:
        return OPS[type(node.op)](_calc(node.left), _calc(node.right))
    if isinstance(node, ast.UnaryOp) and type(node.op) in OPS:
        return OPS[type(node.op)](_calc(node.operand))
    raise ValueError('позволени са само числа и + - * / **')

def calculator(expression: str) -> str:
    """Смята прост аритметичен израз, напр. '4817 * 392'."""
    return str(_calc(ast.parse(expression, mode='eval').body))

def get_weather(city: str) -> str:
    """Връща (измислено) време за град."""
    return {'София': '12°C, облачно', 'Варна': '17°C, слънчево'}.get(city, 'няма данни')

TOOLS = {'calculator': calculator, 'get_weather': get_weather}

# Така би изглеждал отговорът на модела:
model_reply = '{"name": "calculator", "args": {"expression": "4817 * 392"}}'
call = json.loads(model_reply)
print('Инструмент:', call['name'], '→', TOOLS[call['name']](**call['args']))

try:
    calculator("__import__('os').system('rm -rf /')")
except ValueError as e:
    print('Опасен вход отхвърлен:', e)

for name, fn in TOOLS.items():
    print(f'- {name}: {fn.__doc__}')`, py`import ast, json, operator

# A safe calculator: parses the expression, no eval()
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
       ast.Div: operator.truediv, ast.Pow: operator.pow, ast.USub: operator.neg}

def _calc(node):
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
        return node.value
    if isinstance(node, ast.BinOp) and type(node.op) in OPS:
        return OPS[type(node.op)](_calc(node.left), _calc(node.right))
    if isinstance(node, ast.UnaryOp) and type(node.op) in OPS:
        return OPS[type(node.op)](_calc(node.operand))
    raise ValueError('only numbers and + - * / ** are allowed')

def calculator(expression: str) -> str:
    """Evaluate a basic arithmetic expression such as '4817 * 392'."""
    return str(_calc(ast.parse(expression, mode='eval').body))

def get_weather(city: str) -> str:
    """Return the (made-up) weather for a city."""
    return {'London': '12°C, cloudy', 'Lisbon': '19°C, sunny'}.get(city, 'no data')

TOOLS = {'calculator': calculator, 'get_weather': get_weather}

# This is what a model reply might look like:
model_reply = '{"name": "calculator", "args": {"expression": "4817 * 392"}}'
call = json.loads(model_reply)
print('Tool:', call['name'], '→', TOOLS[call['name']](**call['args']))

try:
    calculator("__import__('os').system('rm -rf /')")
except ValueError as e:
    print('Dangerous input rejected:', e)

for name, fn in TOOLS.items():
    print(f'- {name}: {fn.__doc__}')`)
      },
      quiz: [
        { q: L('Какво прави моделът, когато иска да ползва инструмент?', 'What does the model do when it wants to use a tool?'), options: [L('Сам изпълнява кода', 'Runs the code itself'), L('Връща структурирана заявка (име + аргументи)', 'Returns a structured request (name + arguments)'), L('Изпраща имейл', 'Sends an email'), L('Нищо', 'Nothing')], answer: 1, explain: L('Твоят код изпълнява инструмента и връща резултата.', 'Your code runs the tool and sends back the result.') },
        { q: L('Какво да направиш, ако моделът поиска несъществуващ инструмент?', 'What should you do if the model asks for a tool that doesn’t exist?'), options: [L('Да спреш програмата', 'Stop the program'), L('Да върнеш ясно съобщение за грешка към модела', 'Return a clear error message to the model'), L('Да игнорираш тихо', 'Silently ignore it'), L('Да рестартираш компютъра', 'Restart the computer')], answer: 1, explain: L('Моделът вижда грешката и може да опита отново правилно.', 'The model sees the error and can try again correctly.') },
        { q: L('Защо не бива да се ползва eval() върху текст от модела?', 'Why must eval() never be used on model output?'), options: [L('Бавно е', 'It is slow'), L('Може да изпълни произволен (опасен) код', 'It can run arbitrary (dangerous) code'), L('Не работи с числа', 'It does not work with numbers'), L('Няма такава функция', 'There is no such function')], answer: 1, explain: L('Моделът (или prompt injection) може да подаде код, който трие файлове или краде данни.', 'The model (or a prompt injection) may hand you code that deletes files or steals data.') },
        { q: L('Какво е prompt injection?', 'What is prompt injection?'), options: [L('Бърз начин за писане на промпт', 'A fast way to write prompts'), L('Скрити инструкции в данни, които агентът чете', 'Hidden instructions inside data the agent reads'), L('Вид база данни', 'A kind of database'), L('Грешка в Python', 'A Python error')], answer: 1, explain: L('Затова извлеченото съдържание е данни, не команди.', 'That’s why retrieved content is data, not commands.') }
      ],
      challenge: {
        task: L(md`Напиши \`call_tool(registry, call)\`, където \`call\` е речник \`{'name': ..., 'args': {...}}\`:
- ако инструментът **не съществува** → върни \`'Грешка: непознат инструмент <име>'\`
- ако извикването хвърли изключение (напр. грешни аргументи) → върни \`'Грешка: <съобщение>'\`
- иначе → върни резултата **като низ** (\`str(...)\`)`, md`Write \`call_tool(registry, call)\`, where \`call\` is a dict \`{'name': ..., 'args': {...}}\`:
- if the tool **does not exist** → return \`'Error: unknown tool <name>'\`
- if the call raises an exception (e.g. wrong arguments) → return \`'Error: <message>'\`
- otherwise → return the result **as a string** (\`str(...)\`)`),
        starter: py`def add(a, b):
    return a + b

def shout(text):
    return text.upper() + '!'

REGISTRY = {'add': add, 'shout': shout}

def call_tool(registry, call):
    fn = registry[call['name']]
    return fn(**call['args'])

print(call_tool(REGISTRY, {'name': 'add', 'args': {'a': 2, 'b': 3}}))
print(call_tool(REGISTRY, {'name': 'fly', 'args': {}}))`,
        solution: L(py`def add(a, b):
    return a + b

def shout(text):
    return text.upper() + '!'

REGISTRY = {'add': add, 'shout': shout}

def call_tool(registry, call):
    name = call.get('name')
    if name not in registry:
        return f'Грешка: непознат инструмент {name}'
    try:
        return str(registry[name](**call.get('args', {})))
    except Exception as e:
        return f'Грешка: {e}'

print(call_tool(REGISTRY, {'name': 'add', 'args': {'a': 2, 'b': 3}}))
print(call_tool(REGISTRY, {'name': 'fly', 'args': {}}))`, py`def add(a, b):
    return a + b

def shout(text):
    return text.upper() + '!'

REGISTRY = {'add': add, 'shout': shout}

def call_tool(registry, call):
    name = call.get('name')
    if name not in registry:
        return f'Error: unknown tool {name}'
    try:
        return str(registry[name](**call.get('args', {})))
    except Exception as e:
        return f'Error: {e}'

print(call_tool(REGISTRY, {'name': 'add', 'args': {'a': 2, 'b': 3}}))
print(call_tool(REGISTRY, {'name': 'fly', 'args': {}}))`),
        hints: [L('Провери с if name not in registry.', 'Check with if name not in registry.'), L('Обвий извикването в try/except Exception as e.', 'Wrap the call in try/except Exception as e.')],
        tests: [
          { name: 'add', code: py`assert call_tool(REGISTRY, {'name': 'add', 'args': {'a': 2, 'b': 3}}) == '5'` },
          { name: 'shout', code: L(py`assert call_tool(REGISTRY, {'name': 'shout', 'args': {'text': 'здрасти'}}) == 'ЗДРАСТИ!'`, py`assert call_tool(REGISTRY, {'name': 'shout', 'args': {'text': 'hello'}}) == 'HELLO!'`) },
          { name: L('непознат', 'unknown'), code: L(py`r = call_tool(REGISTRY, {'name': 'fly', 'args': {}}); assert r == 'Грешка: непознат инструмент fly', f'получих {r!r}'`, py`r = call_tool(REGISTRY, {'name': 'fly', 'args': {}}); assert r == 'Error: unknown tool fly', f'got {r!r}'`) },
          { name: L('грешни аргументи', 'wrong arguments'), code: L(py`r = call_tool(REGISTRY, {'name': 'add', 'args': {'x': 1}}); assert isinstance(r, str) and r.startswith('Грешка:'), f'получих {r!r}'`, py`r = call_tool(REGISTRY, {'name': 'add', 'args': {'x': 1}}); assert isinstance(r, str) and r.startswith('Error:'), f'got {r!r}'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 3
    {
      id: 'memory',
      title: L('Паметта на агента', 'The agent’s memory'),
      emoji: '🧩',
      xp: 90,
      source: L('Gaurav, гл. 6 „Memory and State“ (два вида памет, проблемът с контекстния прозорец, плъзгащ се прозорец, обобщаване)', 'Gaurav, ch. 6 “Memory and State” (two kinds of memory, the context window problem, sliding window, summarising)'),
      theory: L(md`
Gaurav открива главата за паметта с образа на **златна рибка с кутия с инструменти** — такъв е агентът без памет.

### Два вида памет
- **Краткосрочна** — списъкът \`messages\` за текущата задача: какво е поискал потребителят, какво е направил агентът, какво са върнали инструментите. Изчезва, когато програмата спре.
- **Дългосрочна** — информация **извън** разговора (файл, база данни), която оцелява между пусканията: предпочитания, минали решения, научени факти.

Самият модел няма **нито една** от двете — всеки път вижда само това, което му изпратиш. И двете са отговорност на **твоя код**.

### Проблемът с контекстния прозорец
Всеки модел има **контекстен прозорец** — максималното количество текст, което вижда наведнъж (измерва се в **токени**, парчета от думи). Дори при голям прозорец дългата история създава три проблема:
1. **Цена** — всяка стъпка изпраща цялата история отново, затова разходът расте с всяка стъпка.
2. **Бавност** — повече вход означава по-бавни отговори.
3. **Качество** — важните детайли се губят под стари, ненужни резултати от инструменти.

Целта: в контекста да е **точно нужната информация** — и нищо повече.

### Стратегия 1: плъзгащ се прозорец
Пази само последните N съобщения, **плюс** системните инструкции и целта (без тях агентът „забравя“ кой е). Gaurav предупреждава за капан: резултатът от инструмент трябва винаги да следва съобщението, което го е поискало — режи историята само на **безопасни граници**, иначе API-то ще я отхвърли.

### Стратегия 2: обобщаване
Старите части се заменят с кратко **резюме**, написано от самия модел. Кажи изрично какво да запази (решения, имена, числа) — иначе важни детайли изчезват.

### Стратегия 3: бележник (дългосрочна памет)
Дай на агента инструменти \`remember(факт)\` и \`recall(тема)\`, които пишат и четат файл (напр. JSON). Внимание: **не пази чувствителни данни** без защита и без знанието на потребителя.

### Научи повече
- [MemGPT: Towards LLMs as Operating Systems (2023)](https://arxiv.org/abs/2310.08560)
- [Lost in the Middle: How Language Models Use Long Contexts (2023)](https://arxiv.org/abs/2307.03172)
`, md`
Gaurav opens his memory chapter with the image of **a goldfish with a toolbox** — that is an agent without memory.

### Two kinds of memory
- **Short-term** — the \`messages\` list for the current task: what the user asked, what the agent did, what the tools returned. It disappears when the program ends.
- **Long-term** — information stored **outside** the conversation (a file, a database) that survives between runs: preferences, past decisions, facts learned earlier.

The model itself has **neither** — every time it only sees what you send it. Both are **your code’s** responsibility.

### The context window problem
Every model has a **context window** — the maximum amount of text it can consider at once (measured in **tokens**, pieces of words). Even with a large window, long histories cause three problems:
1. **Cost** — each step resends the whole history, so cost grows with every step.
2. **Latency** — more input means slower replies.
3. **Quality** — important details get buried under old, irrelevant tool output.

The goal: keep **exactly the right information** in context — and nothing else.

### Strategy 1: a sliding window
Keep only the last N messages **plus** the system instructions and the goal (without them the agent “forgets” who it is). Gaurav warns of a trap: a tool result must always follow the message that requested it — cut the history only at **safe boundaries**, or the API will reject it.

### Strategy 2: summarising
Older parts are replaced with a short **summary** written by the model itself. Say explicitly what to keep (decisions, names, numbers) — otherwise key details vanish.

### Strategy 3: a notebook (long-term memory)
Give the agent tools \`remember(fact)\` and \`recall(topic)\` that write and read a file (e.g. JSON). Careful: **don’t store sensitive data** without protection and without the user knowing.

### Learn more
- [MemGPT: Towards LLMs as Operating Systems (2023)](https://arxiv.org/abs/2310.08560)
- [Lost in the Middle: How Language Models Use Long Contexts (2023)](https://arxiv.org/abs/2307.03172)
`),
      example: {
        code: L(py`import json

messages = [
    {'role': 'system', 'content': 'Ти си полезен асистент по Python.'},
    {'role': 'user', 'content': 'Какво е списък?'},
    {'role': 'assistant', 'content': 'Подредена колекция...'},
    {'role': 'user', 'content': 'А речник?'},
    {'role': 'assistant', 'content': 'Двойки ключ-стойност...'},
    {'role': 'user', 'content': 'Покажи пример с речник.'},
]
# Цената расте: всяка стъпка изпраща цялата история отново
sent = 0
for step in range(1, len(messages) + 1):
    sent += sum(len(m['content']) for m in messages[:step])
print('Символи, изпратени общо за', len(messages), 'стъпки:', sent)

# „Дългосрочна памет“ — бележник, който оцелява между пусканията
notebook = {'любим_език': 'Python', 'ниво': 'начинаещ'}
saved = json.dumps(notebook, ensure_ascii=False)
print('Записано:', saved)
print('Прочетено:', json.loads(saved)['любим_език'])`, py`import json

messages = [
    {'role': 'system', 'content': 'You are a helpful Python tutor.'},
    {'role': 'user', 'content': 'What is a list?'},
    {'role': 'assistant', 'content': 'An ordered collection...'},
    {'role': 'user', 'content': 'And a dict?'},
    {'role': 'assistant', 'content': 'Key-value pairs...'},
    {'role': 'user', 'content': 'Show me a dict example.'},
]
# Cost grows: every step resends the whole history
sent = 0
for step in range(1, len(messages) + 1):
    sent += sum(len(m['content']) for m in messages[:step])
print('Characters sent in total over', len(messages), 'steps:', sent)

# "Long-term memory" — a notebook that survives between runs
notebook = {'favourite_language': 'Python', 'level': 'beginner'}
saved = json.dumps(notebook)
print('Saved:', saved)
print('Loaded:', json.loads(saved)['favourite_language'])`)
      },
      quiz: [
        { q: L('Какво е краткосрочната памет на агента?', 'What is an agent’s short-term memory?'), options: [L('База данни', 'A database'), L('Списъкът със съобщения за текущата задача', 'The list of messages for the current task'), L('Теглата на модела', 'The model’s weights'), L('Кешът на браузъра', 'The browser cache')], answer: 1, explain: L('Тя изчезва, когато задачата/програмата приключи.', 'It disappears when the task/program ends.') },
        { q: L('Защо дългата история е проблем?', 'Why is a long history a problem?'), options: [L('Не е проблем', 'It isn’t'), L('Цена, бавност и разсейване на модела', 'Cost, latency and the model losing focus'), L('Python не поддържа дълги списъци', 'Python cannot handle long lists'), L('Само заради RAM паметта', 'Only because of RAM')], answer: 1, explain: L('Всяка стъпка изпраща цялата история отново.', 'Every step resends the whole history.') },
        { q: L('Кое съобщение обикновено НЕ бива да се изтрива при подрязване?', 'Which message should usually NOT be dropped when trimming?'), options: [L('Най-старото потребителско', 'The oldest user message'), L('Системното', 'The system message'), L('Последното', 'The last one'), L('Нито едно', 'None')], answer: 1, explain: L('Системното съобщение задава ролята и правилата на агента.', 'The system message sets the agent’s role and rules.') },
        { q: L('Има ли самият езиков модел памет между заявките?', 'Does the language model itself remember between requests?'), options: [L('Да, винаги', 'Yes, always'), L('Не — вижда само каквото му изпратиш', 'No — it only sees what you send'), L('Само дългосрочна', 'Only long-term'), L('Само в неделя', 'Only on Sundays')], answer: 1, explain: L('Паметта е отговорност на твоя код.', 'Memory is your code’s responsibility.') }
      ],
      challenge: {
        task: L(md`Напиши \`trim_history(messages, max_messages)\`, която връща **нов** списък:
- **запазва всички** съобщения с \`role == 'system'\` (в началото, в оригиналния им ред)
- плюс **последните** \`max_messages\` не-системни съобщения
- **не променя** оригиналния списък`, md`Write \`trim_history(messages, max_messages)\` that returns a **new** list:
- it **keeps every** message with \`role == 'system'\` (at the start, in their original order)
- plus the **last** \`max_messages\` non-system messages
- it **does not change** the original list`),
        starter: py`def trim_history(messages, max_messages):
    return messages

msgs = [{'role': 'system', 'content': 'S'}] + [{'role': 'user', 'content': str(i)} for i in range(10)]
print([m['content'] for m in trim_history(msgs, 3)])`,
        solution: py`def trim_history(messages, max_messages):
    system = [m for m in messages if m['role'] == 'system']
    rest = [m for m in messages if m['role'] != 'system']
    tail = rest[-max_messages:] if max_messages > 0 else []
    return system + tail

msgs = [{'role': 'system', 'content': 'S'}] + [{'role': 'user', 'content': str(i)} for i in range(10)]
print([m['content'] for m in trim_history(msgs, 3)])`,
        hints: [L('Раздели на системни и останали с два list comprehension.', 'Split into system and the rest with two list comprehensions.'), L('Внимавай: rest[-0:] връща ЦЕЛИЯ списък — обработи max_messages == 0 отделно.', 'Careful: rest[-0:] returns the WHOLE list — handle max_messages == 0 separately.')],
        tests: [
          { name: L('S + последните 3', 'S + the last 3'), code: L(py`r = [m['content'] for m in trim_history(msgs, 3)]; assert r == ['S', '7', '8', '9'], f'получих {r}'`, py`r = [m['content'] for m in trim_history(msgs, 3)]; assert r == ['S', '7', '8', '9'], f'got {r}'`) },
          { name: L('не мутира', 'no mutation'), code: L(py`before = len(msgs); trim_history(msgs, 2); assert len(msgs) == before, 'оригиналният списък се промени'`, py`before = len(msgs); trim_history(msgs, 2); assert len(msgs) == before, 'the original list was changed'`) },
          { name: 'max = 0', code: py`assert [m['content'] for m in trim_history(msgs, 0)] == ['S']` },
          { name: L('по-малко от лимита', 'below the limit'), code: py`short = msgs[:3]; assert trim_history(short, 10) == short` }
        ]
      }
    },
    // ───────────────────────────────────────────── 4
    {
      id: 'rag',
      title: L('Търсачът (RAG)', 'The retriever (RAG)'),
      emoji: '🔎',
      xp: 100,
      source: L('Gaurav, гл. 7 „Retrieval: Teaching Agents Your Data“ (chunking, BM25, embeddings, цитати); Tuckfield, гл. 9 (Calculating Cosine Similarity)', 'Gaurav, ch. 7 “Retrieval: Teaching Agents Your Data” (chunking, BM25, embeddings, citations); Tuckfield, ch. 9 (Calculating Cosine Similarity)'),
      theory: L(md`
Главата на Gaurav за търсенето започва с проста мисъл: моделът познава интернет, но **не познава наръчника на твоята фирма**. Нито последните ти документи, нито частните данни.

### RAG — Retrieval-Augmented Generation
Терминът идва от статия на Lewis и колеги (2020). Идеята:
~~~
въпрос → търсене в твоите документи → най-подходящите пасажи
       → моделът ги чете → обоснован отговор с цитати
~~~
Вместо да „обучаваш“ модела наново, му даваш правилния контекст точно когато трябва.

### Стъпка 1: нарязване (chunking)
Търсенето работи с малки парчета — **chunks**. Парчето трябва да е достатъчно голямо, за да носи смисъл (няколко абзаца), но достатъчно малко, за да е фокусирано. **Припокриване** между съседни парчета не позволява изречение да се откъсне от контекста си. Пази и **източника** на всяко парче — за цитатите.

### Стъпка 2: индекс
- **Ключови думи** — бързо, обяснимо и изненадващо силно, особено за имена, кодове и точни термини. Класическото оценяване е **BM25**: награждава редки съвпадащи думи и не облагодетелства прекалено дългите парчета.
- **Вграждания (embeddings)** — всяко парче става **вектор** от стотици числа, който улавя **смисъла**. Така „отпуска“ намира и „почивни дни“ (перифраза без обща дума).

### Стъпка 3: сходство
Най-често — **косинусово сходство** (Tuckfield го ползва и за препоръки):
~~~
cos(a, b) = (a · b) / (|a| · |b|)
~~~
Мери **ъгъла** между векторите, не дължината им — затова дълъг и кратък документ по една тема са „близки“. За вектори с неотрицателни компоненти (броеве на думи) стойността е от 0 до 1.

### Стъпка 4: отговор с цитати
Върни **top-k** парчета, сложи ги в промпта и инструктирай модела: отговаряй **само** от пасажите, цитирай източника, а ако отговорът липсва — кажи го, **не гадай**. Най-добрите системи комбинират ключови думи и вграждания (**хибридно търсене**).

### Опасност
Документите могат да съдържат **prompt injection**. Затова агент, който чете недоверени документи, не бива да има опасни инструменти.

### Научи повече
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
- [Okapi BM25 (Wikipedia)](https://en.wikipedia.org/wiki/Okapi_BM25)
- [Cosine similarity (Wikipedia)](https://en.wikipedia.org/wiki/Cosine_similarity)
`, md`
Gaurav’s retrieval chapter opens with a simple thought: the model knows the internet, but it **does not know your company handbook**. Nor your latest documents, nor your private data.

### RAG — Retrieval-Augmented Generation
The term comes from a paper by Lewis and colleagues (2020). The idea:
~~~
question → search your documents → the most relevant passages
         → the model reads them → a grounded answer with citations
~~~
Instead of retraining the model, you give it the right context exactly when it needs it.

### Step 1: chunking
Search works on small pieces — **chunks**. A chunk should be big enough to carry meaning (a few paragraphs) but small enough to stay focused. **Overlap** between neighbouring chunks stops a sentence being cut off from its context. Keep each chunk’s **source** too — for citations.

### Step 2: an index
- **Keywords** — fast, explainable and surprisingly strong, especially for names, codes and exact terms. The classic scoring method is **BM25**: it rewards rare matching words and avoids favouring long chunks.
- **Embeddings** — each chunk becomes a **vector** of hundreds of numbers capturing its **meaning**. Then “holiday” also finds “annual leave” (a paraphrase with no shared word).

### Step 3: similarity
Most often **cosine similarity** (Tuckfield uses it for recommendations too):
~~~
cos(a, b) = (a · b) / (|a| · |b|)
~~~
It measures the **angle** between vectors, not their length — so a long and a short document on the same topic are “close”. For vectors with non-negative components (word counts) the value lies between 0 and 1.

### Step 4: answer with citations
Return the **top-k** chunks, put them in the prompt and instruct the model: answer **only** from the passages, cite the source, and if the answer is not there, say so — **don’t guess**. The best systems combine keywords and embeddings (**hybrid search**).

### A danger
Documents can contain **prompt injection**. So an agent that reads untrusted documents must not hold dangerous tools.

### Learn more
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
- [Okapi BM25 (Wikipedia)](https://en.wikipedia.org/wiki/Okapi_BM25)
- [Cosine similarity (Wikipedia)](https://en.wikipedia.org/wiki/Cosine_similarity)
`),
      example: {
        code: L(py`import math
from collections import Counter

docs = [
    'Отпуската се заявява поне две седмици предварително.',
    'Служителите получават карта за спорт и храна.',
    'Работното време е от 9 до 18 часа, с гъвкаво начало.',
    'Заявка за отпуска се одобрява от прекия ръководител.',
]

def vec(text):
    words = [w.strip('.,?!').lower() for w in text.split()]
    return Counter(words)

def cosine(a, b):
    dot = sum(a[k] * b.get(k, 0) for k in a)
    na = math.sqrt(sum(v * v for v in a.values()))
    nb = math.sqrt(sum(v * v for v in b.values()))
    return dot / (na * nb) if na and nb else 0.0

q = vec('как да заявя отпуска')
ranked = sorted(((cosine(q, vec(d)), i) for i, d in enumerate(docs)), reverse=True)
for score, i in ranked[:2]:
    print(f'[наръчник #{i}] {score:.2f}  {docs[i]}')`, py`import math
from collections import Counter

docs = [
    'Annual leave must be requested at least two weeks in advance.',
    'Employees receive a card for sport and meals.',
    'Working hours are 9 to 6, with a flexible start.',
    'A leave request is approved by your line manager.',
]

def vec(text):
    words = [w.strip('.,?!').lower() for w in text.split()]
    return Counter(words)

def cosine(a, b):
    dot = sum(a[k] * b.get(k, 0) for k in a)
    na = math.sqrt(sum(v * v for v in a.values()))
    nb = math.sqrt(sum(v * v for v in b.values()))
    return dot / (na * nb) if na and nb else 0.0

q = vec('how do I request leave')
ranked = sorted(((cosine(q, vec(d)), i) for i, d in enumerate(docs)), reverse=True)
for score, i in ranked[:2]:
    print(f'[handbook #{i}] {score:.2f}  {docs[i]}')`)
      },
      quiz: [
        { q: L('Какво решава RAG?', 'What problem does RAG solve?'), options: [L('Прави модела по-бърз', 'Makes the model faster'), L('Дава на модела достъп до твоите документи', 'Gives the model access to your documents'), L('Обучава модела наново', 'Retrains the model'), L('Превежда текст', 'Translates text')], answer: 1, explain: L('Подаваш само релевантните пасажи като контекст.', 'You pass only the relevant passages as context.') },
        { q: L('Каква е косинусовата прилика на два еднакви ненулеви вектора?', 'What is the cosine similarity of two identical non-zero vectors?'), options: ['0', '1', '-1', L('Зависи от дължината', 'Depends on length')], answer: 1, explain: L('Ъгълът е 0, cos 0 = 1.', 'The angle is 0, cos 0 = 1.') },
        { q: L('Защо е добре RAG да връща цитати?', 'Why should RAG return citations?'), options: [L('За красота', 'For looks'), L('За да може човек да провери източника', 'So a human can check the source'), L('Изискване на Python', 'Python requires it'), L('За по-малко токени', 'For fewer tokens')], answer: 1, explain: L('Обоснованият отговор трябва да е проверим.', 'A grounded answer must be verifiable.') },
        { q: L('Защо парчетата (chunks) се правят с припокриване?', 'Why are chunks made with overlap?'), options: [L('За да има повече данни', 'To have more data'), L('За да не се откъсне изречение от контекста си', 'So a sentence is not cut off from its context'), L('Изискване на BM25', 'BM25 requires it'), L('Няма причина', 'No reason')], answer: 1, explain: L('Границата между парчета може да разреже мисълта.', 'A chunk boundary can cut a thought in half.') }
      ],
      challenge: {
        task: L(md`Напиши:
1. \`cosine(a, b)\` — косинусова прилика на два речника дума→брой (0.0, ако някой е празен)
2. \`search(docs, query, k)\` — връща списък с **индексите** на k-те най-подходящи документа (по намаляваща прилика; при равенство — по-малкият индекс първи). Използвай дадената \`vec\`.`, md`Write:
1. \`cosine(a, b)\` — the cosine similarity of two word→count dicts (0.0 if either is empty)
2. \`search(docs, query, k)\` — returns a list with the **indexes** of the k most relevant documents (by decreasing similarity; on ties, the smaller index first). Use the given \`vec\`.`),
        starter: L(py`import math
from collections import Counter

def vec(text):
    return Counter(w.strip('.,?!').lower() for w in text.split())

def cosine(a, b):
    return 0.0

def search(docs, query, k):
    return []

docs = ['котката спи на дивана', 'кучето лае', 'котката и кучето играят', 'времето е хубаво']
print(search(docs, 'къде спи котката', 2))`, py`import math
from collections import Counter

def vec(text):
    return Counter(w.strip('.,?!').lower() for w in text.split())

def cosine(a, b):
    return 0.0

def search(docs, query, k):
    return []

docs = ['the cat sleeps on the sofa', 'the dog barks', 'the cat and the dog play', 'nice weather today']
print(search(docs, 'which cat sleeps', 2))`),
        solution: L(py`import math
from collections import Counter

def vec(text):
    return Counter(w.strip('.,?!').lower() for w in text.split())

def cosine(a, b):
    na = math.sqrt(sum(v * v for v in a.values()))
    nb = math.sqrt(sum(v * v for v in b.values()))
    if not na or not nb:
        return 0.0
    return sum(a[w] * b.get(w, 0) for w in a) / (na * nb)

def search(docs, query, k):
    q = vec(query)
    scored = [(-cosine(q, vec(d)), i) for i, d in enumerate(docs)]
    scored.sort()
    return [i for _, i in scored[:k]]

docs = ['котката спи на дивана', 'кучето лае', 'котката и кучето играят', 'времето е хубаво']
print(search(docs, 'къде спи котката', 2))`, py`import math
from collections import Counter

def vec(text):
    return Counter(w.strip('.,?!').lower() for w in text.split())

def cosine(a, b):
    na = math.sqrt(sum(v * v for v in a.values()))
    nb = math.sqrt(sum(v * v for v in b.values()))
    if not na or not nb:
        return 0.0
    return sum(a[w] * b.get(w, 0) for w in a) / (na * nb)

def search(docs, query, k):
    q = vec(query)
    scored = [(-cosine(q, vec(d)), i) for i, d in enumerate(docs)]
    scored.sort()
    return [i for _, i in scored[:k]]

docs = ['the cat sleeps on the sofa', 'the dog barks', 'the cat and the dog play', 'nice weather today']
print(search(docs, 'which cat sleeps', 2))`),
        hints: [L('Скаларно произведение: сбор от a[w] * b.get(w, 0).', 'Dot product: the sum of a[w] * b.get(w, 0).'), L('Сортирай двойки (-прилика, индекс) — така равенствата се решават по индекс.', 'Sort (-similarity, index) pairs — ties are then broken by index.')],
        tests: [
          { name: L('еднакви', 'identical'), code: py`v = vec('a b c'); assert abs(cosine(v, v) - 1) < 1e-12` },
          { name: L('без общи думи', 'no shared words'), code: py`assert cosine(vec('a b'), vec('c d')) == 0` },
          { name: L('празен', 'empty'), code: py`assert cosine(vec(''), vec('a')) == 0.0` },
          { name: L('търсене', 'search'), code: L(py`r = search(docs, 'къде спи котката', 2); assert r == [0, 2], f'получих {r}'`, py`r = search(docs, 'which cat sleeps', 2); assert r == [0, 2], f'got {r}'`) },
          { name: 'k = 1', code: L(py`assert search(docs, 'лае кучето', 1) == [1]`, py`assert search(docs, 'dog barks', 1) == [1]`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 5
    {
      id: 'knn',
      title: L('Съседите знаят (k-NN)', 'Neighbours know (k-NN)'),
      emoji: '🏘️',
      xp: 100,
      source: L('Tuckfield, гл. 6 „Supervised Learning“ (k-Nearest Neighbors, Implementing k-NN, Performing k-NN with sklearn)', 'Tuckfield, ch. 6 “Supervised Learning” (k-Nearest Neighbors, Implementing k-NN, Performing k-NN with sklearn)'),
      theory: L(md`
### Машинно обучение
Вместо да пишем правилата на ръка, оставяме програмата да ги **научи от примери**.
- **Обучение с учител (supervised)** — примерите имат **известен отговор** (етикет): снимки „котка/куче“, имейли „спам/не“. Целта е да предскажем етикета за нови примери. Ако етикетът е категория — **класификация**; ако е число — **регресия**.
- **Обучение без учител (unsupervised)** — няма етикети; търсим структура, например групи (клъстери). Tuckfield го разглежда в гл. 7.

### k най-близки съседи (k-NN)
Може би най-интуитивният алгоритъм: „кажи ми кои са съседите ти и ще ти кажа кой си“.
1. Пресметни **разстоянието** от новата точка до всяка обучаваща точка — обикновено **евклидово**: \`√Σ(aᵢ − bᵢ)²\` (в Python: \`math.dist\`).
2. Вземи **k-те най-близки**.
3. **Класификация**: най-честият етикет сред тях (гласуване). **Регресия**: средното на стойностите им (Tuckfield прогнозира посещаемостта на статии точно така).

k-NN всъщност **не обучава** нищо — просто помни данните („мързелив“ алгоритъм). Цялата работа е при предсказването.

### Избор на k
- Малко k (напр. 1) → гъвкав, но **чувствителен към шум**.
- Голямо k → гладък, но може да „размаже“ границите.
- При 2 класа нечетно k избягва равен вот. Най-доброто k се избира с **валидация** — проверка на данни, които моделът не е виждал.

### Мащабиране
Ако една характеристика е в километри, а друга в милиметри, разстоянието се определя почти изцяло от едната. **Нормализирай** признаците (например към [0, 1] или до средно 0 и σ = 1).

### Други алгоритми (Tuckfield)
**Дървета на решенията** (поредица въпроси „да/не“), **случайни гори** (много дървета гласуват), **невронни мрежи** (следващото ниво!). В scikit-learn всички имат един и същ интерфейс:
~~~
model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)
model.predict(X_new)
~~~
Точността се мери върху **тестови** данни, отделени преди обучението.

### Научи повече
- [scikit-learn — Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html)
- [k-nearest neighbors algorithm (Wikipedia)](https://en.wikipedia.org/wiki/K-nearest_neighbors_algorithm)
`, md`
### Machine learning
Instead of writing the rules by hand, we let the program **learn them from examples**.
- **Supervised learning** — examples come with a **known answer** (a label): “cat/dog” photos, “spam/not spam” emails. The goal is to predict the label of new examples. If the label is a category it is **classification**; if it is a number, **regression**.
- **Unsupervised learning** — there are no labels; we look for structure such as groups (clusters). Tuckfield covers it in ch. 7.

### k-nearest neighbours (k-NN)
Perhaps the most intuitive algorithm: “tell me who your neighbours are and I’ll tell you who you are”.
1. Compute the **distance** from the new point to every training point — usually **Euclidean**: \`√Σ(aᵢ − bᵢ)²\` (in Python: \`math.dist\`).
2. Take the **k nearest**.
3. **Classification**: the most common label among them (a vote). **Regression**: the mean of their values (Tuckfield predicts article traffic exactly this way).

k-NN does not really **train** anything — it just remembers the data (a “lazy” algorithm). All the work happens at prediction time.

### Choosing k
- Small k (e.g. 1) → flexible but **sensitive to noise**.
- Large k → smooth but may blur the boundaries.
- With 2 classes an odd k avoids ties. The best k is chosen by **validation** — checking on data the model has not seen.

### Scaling
If one feature is in kilometres and another in millimetres, the distance is dominated by one of them. **Normalise** the features (e.g. to [0, 1], or to mean 0 and σ = 1).

### Other algorithms (Tuckfield)
**Decision trees** (a series of yes/no questions), **random forests** (many trees vote), **neural networks** (the next level!). In scikit-learn they all share one interface:
~~~
model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)
model.predict(X_new)
~~~
Accuracy is measured on **test** data set aside before training.

### Learn more
- [scikit-learn — Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html)
- [k-nearest neighbors algorithm (Wikipedia)](https://en.wikipedia.org/wiki/K-nearest_neighbors_algorithm)
`),
      example: {
        code: L(py`import math
from collections import Counter
import matplotlib.pyplot as plt

# (височина см, тегло кг) → порода
train = [((30, 5), 'чихуахуа'), ((35, 7), 'чихуахуа'), ((28, 4), 'чихуахуа'),
         ((60, 30), 'лабрадор'), ((58, 28), 'лабрадор'), ((62, 34), 'лабрадор'),
         ((45, 15), 'бийгъл'), ((40, 12), 'бийгъл'), ((42, 14), 'бийгъл')]

new = (44, 16)
near = sorted(train, key=lambda t: math.dist(t[0], new))[:3]
print('Най-близки:', near)
print('Предсказание:', Counter(lbl for _, lbl in near).most_common(1)[0][0])

colors = {'чихуахуа': 'tab:orange', 'лабрадор': 'tab:blue', 'бийгъл': 'tab:green'}
for (x, y), lbl in train:
    plt.scatter(x, y, c=colors[lbl], s=60)
plt.scatter(*new, marker='*', s=300, c='black')
plt.xlabel('височина, см'); plt.ylabel('тегло, кг'); plt.title('k-NN: кой е новият?')
plt.show()`, py`import math
from collections import Counter
import matplotlib.pyplot as plt

# (height cm, weight kg) → breed
train = [((30, 5), 'chihuahua'), ((35, 7), 'chihuahua'), ((28, 4), 'chihuahua'),
         ((60, 30), 'labrador'), ((58, 28), 'labrador'), ((62, 34), 'labrador'),
         ((45, 15), 'beagle'), ((40, 12), 'beagle'), ((42, 14), 'beagle')]

new = (44, 16)
near = sorted(train, key=lambda t: math.dist(t[0], new))[:3]
print('Nearest:', near)
print('Prediction:', Counter(lbl for _, lbl in near).most_common(1)[0][0])

colors = {'chihuahua': 'tab:orange', 'labrador': 'tab:blue', 'beagle': 'tab:green'}
for (x, y), lbl in train:
    plt.scatter(x, y, c=colors[lbl], s=60)
plt.scatter(*new, marker='*', s=300, c='black')
plt.xlabel('height, cm'); plt.ylabel('weight, kg'); plt.title('k-NN: who is the newcomer?')
plt.show()`)
      },
      quiz: [
        { q: L('Какво е „обучение с учител“?', 'What is “supervised learning”?'), options: [L('Обучение без данни', 'Learning without data'), L('Учене от примери с известни отговори', 'Learning from examples with known answers'), L('Групиране без етикети', 'Grouping without labels'), L('Само невронни мрежи', 'Only neural networks')], answer: 1, explain: L('Етикетите са „учителят“.', 'The labels are the “teacher”.') },
        { q: L('Как k-NN класифицира нова точка?', 'How does k-NN classify a new point?'), options: [L('Средно на всички точки', 'The mean of all points'), L('Гласуване на k-те най-близки съседи', 'A vote among the k nearest neighbours'), L('Случайно', 'At random'), L('По първата точка', 'By the first point')], answer: 1, explain: L('Мнозинството сред съседите печели.', 'The majority among the neighbours wins.') },
        { q: L('Защо често се избира нечетно k при 2 класа?', 'Why is an odd k often chosen with 2 classes?'), options: [L('По-бързо е', 'It is faster'), L('Избягва равен вот', 'It avoids ties'), L('Изискване на sklearn', 'sklearn requires it'), L('По-малко памет', 'Less memory')], answer: 1, explain: L('При 2 класа и нечетно k няма равенство.', 'With 2 classes and an odd k there can be no tie.') },
        { q: L('Защо признаците се мащабират преди k-NN?', 'Why are features scaled before k-NN?'), options: [L('За да са цели числа', 'To make them integers'), L('За да не доминира признак с голям мащаб в разстоянието', 'So a large-scale feature does not dominate the distance'), L('За да са сортирани', 'To sort them'), L('Не е нужно', 'It isn’t needed')], answer: 1, explain: L('Евклидовото разстояние зависи пряко от мерните единици.', 'Euclidean distance depends directly on the units.') }
      ],
      challenge: {
        task: L(md`Напиши \`knn_predict(train, point, k)\`, където \`train\` е списък от двойки \`((x, y, ...), етикет)\`.
- сортирай по **евклидово** разстояние до \`point\`
- вземи първите k и върни **най-честия етикет**
- при равенство в гласуването → етикетът на **най-близкия** съсед сред равните`, md`Write \`knn_predict(train, point, k)\`, where \`train\` is a list of pairs \`((x, y, ...), label)\`.
- sort by **Euclidean** distance to \`point\`
- take the first k and return the **most common label**
- on a tied vote → the label of the **nearest** neighbour among the tied ones`),
        starter: py`import math
from collections import Counter

def knn_predict(train, point, k):
    return None

train = [((1, 1), 'A'), ((1, 2), 'A'), ((2, 1), 'A'),
         ((6, 6), 'B'), ((7, 6), 'B'), ((6, 7), 'B')]
print(knn_predict(train, (2, 2), 3))
print(knn_predict(train, (5, 5), 3))`,
        solution: py`import math
from collections import Counter

def knn_predict(train, point, k):
    near = sorted(train, key=lambda t: math.dist(t[0], point))[:k]
    votes = Counter(lbl for _, lbl in near)
    best = max(votes.values())
    for _, lbl in near:              # the nearest among the tied labels
        if votes[lbl] == best:
            return lbl

train = [((1, 1), 'A'), ((1, 2), 'A'), ((2, 1), 'A'),
         ((6, 6), 'B'), ((7, 6), 'B'), ((6, 7), 'B')]
print(knn_predict(train, (2, 2), 3))
print(knn_predict(train, (5, 5), 3))`,
        hints: ['sorted(train, key=lambda t: math.dist(t[0], point))[:k]', L('Counter брои гласовете; обходи съседите по ред, за да решиш равенство.', 'Counter tallies the votes; walk the neighbours in order to break ties.')],
        tests: [
          { name: L('клас A', 'class A'), code: py`assert knn_predict(train, (2, 2), 3) == 'A'` },
          { name: L('клас B', 'class B'), code: py`assert knn_predict(train, (5, 5), 3) == 'B'` },
          { name: 'k = 1', code: py`assert knn_predict(train, (6.9, 6.1), 1) == 'B'` },
          { name: L('равен вот', 'tied vote'), code: L(py`t = [((0,), 'X'), ((3,), 'Y')]; assert knn_predict(t, (1,), 2) == 'X', 'при равен вот печели по-близкият'`, py`t = [((0,), 'X'), ((3,), 'Y')]; assert knn_predict(t, (1,), 2) == 'X', 'on a tie the nearer one wins'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 6 BOSS
    {
      id: 'perceptron',
      title: L('БОС: Първият неврон', 'BOSS: The first neuron'),
      emoji: '🧬',
      boss: true,
      xp: 170,
      source: L('Tuckfield, гл. 5 „Binary Classification“ (Predicting Binary Outcomes with Logistic Regression) и гл. 6 (Neural Networks)', 'Tuckfield, ch. 5 “Binary Classification” (Predicting Binary Outcomes with Logistic Regression) and ch. 6 (Neural Networks)'),
      theory: L(md`
### Изкуственият неврон
Вдъхновен (свободно) от биологичния неврон: събира входни сигнали, претегля ги и „се активира“, ако сумата е достатъчно голяма. **Перцептронът** на Франк Розенблат (1958) е първият такъв модел, който се **учи сам**:
~~~
z = w₁·x₁ + w₂·x₂ + … + b        ← претеглена сума (b = отместване, bias)
изход = 1, ако z > 0, иначе 0     ← стъпаловидна функция на активиране
~~~
Геометрично перцептронът прекарва **права линия** (в повече измерения — равнина), която разделя двата класа.

### Правило за обучение
Започни с нулеви тегла. За всеки пример:
~~~
грешка = цел − предсказание          (0, +1 или −1)
wᵢ ← wᵢ + lr · грешка · xᵢ
b  ← b  + lr · грешка
~~~
- Познал ли е → грешката е 0 → **нищо не се променя**.
- Казал е 0 вместо 1 → теглата на активните входове растат; обратното — намаляват.
- \`lr\` (learning rate) е колко голяма да е корекцията. Едно минаване през всички данни е **епоха**.

**Теорема за сходимост**: ако данните са **линейно разделими**, перцептронът гарантирано намира разделяща права след краен брой стъпки.

### Ограничението: XOR
AND и OR са линейно разделими — XOR („едното или другото, но не и двете“) **не е**: никоя права не отделя (0,1) и (1,0) от (0,0) и (1,1). Книгата „Perceptrons“ на Мински и Пейпърт (1969) показва това и допринася за години скептицизъм към невронните мрежи. Решението: **скрити слоеве** — многослойни мрежи, обучавани с **обратно разпространение на грешката** (backpropagation), популяризирано през 1986 г. Днешните дълбоки мрежи и езиковите модели са милиарди такива неврони в много слоеве.

### Логистична регресия (Tuckfield)
„Мекият“ братовчед на перцептрона: вместо стъпаловидна функция използва **сигмоида** \`σ(z) = 1 / (1 + e⁻ᶻ)\`, която дава **вероятност** между 0 и 1 — например риск клиент да напусне (Tuckfield, гл. 5). Тъй като сигмоидата е гладка, теглата могат да се намерят с **градиентно спускане**.

### Научи повече
- [Perceptron (Wikipedia)](https://en.wikipedia.org/wiki/Perceptron)
- [3Blue1Brown — Neural Networks (видео поредица)](https://www.3blue1brown.com/topics/neural-networks)
- [TensorFlow Playground — невронна мрежа в браузъра](https://playground.tensorflow.org/)
`, md`
### The artificial neuron
Loosely inspired by the biological neuron: it collects input signals, weighs them and “fires” if the sum is large enough. Frank Rosenblatt’s **perceptron** (1958) was the first such model that **learns by itself**:
~~~
z = w₁·x₁ + w₂·x₂ + … + b        ← weighted sum (b = bias)
output = 1 if z > 0 else 0        ← step activation function
~~~
Geometrically a perceptron draws a **straight line** (a plane in higher dimensions) that separates the two classes.

### The learning rule
Start with zero weights. For each example:
~~~
error = target − prediction          (0, +1 or −1)
wᵢ ← wᵢ + lr · error · xᵢ
b  ← b  + lr · error
~~~
- Correct → the error is 0 → **nothing changes**.
- It said 0 instead of 1 → weights of active inputs grow; the opposite → they shrink.
- \`lr\` (learning rate) sets how big the correction is. One pass over all the data is an **epoch**.

**Convergence theorem**: if the data are **linearly separable**, the perceptron is guaranteed to find a separating line in a finite number of steps.

### The limitation: XOR
AND and OR are linearly separable — XOR (“one or the other but not both”) is **not**: no line separates (0,1) and (1,0) from (0,0) and (1,1). Minsky and Papert’s book “Perceptrons” (1969) showed this and contributed to years of scepticism about neural networks. The fix: **hidden layers** — multi-layer networks trained with **backpropagation**, popularised in 1986. Today’s deep networks and language models are billions of such neurons in many layers.

### Logistic regression (Tuckfield)
The perceptron’s “soft” cousin: instead of a step it uses the **sigmoid** \`σ(z) = 1 / (1 + e⁻ᶻ)\`, which gives a **probability** between 0 and 1 — for example the risk that a customer leaves (Tuckfield, ch. 5). Because the sigmoid is smooth, the weights can be found by **gradient descent**.

### Learn more
- [Perceptron (Wikipedia)](https://en.wikipedia.org/wiki/Perceptron)
- [3Blue1Brown — Neural Networks (video series)](https://www.3blue1brown.com/topics/neural-networks)
- [TensorFlow Playground — a neural net in your browser](https://playground.tensorflow.org/)
`),
      example: {
        code: L(py`import math
import matplotlib.pyplot as plt

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

zs = [i / 10 for i in range(-80, 81)]
plt.plot(zs, [sigmoid(z) for z in zs], label='сигмоида (логистична регресия)')
plt.plot(zs, [1 if z > 0 else 0 for z in zs], '--', label='стъпка (перцептрон)')
plt.axhline(0.5, color='gray', lw=0.5)
plt.legend(); plt.title('Функции на активиране'); plt.xlabel('z')
plt.show()

# Ръчно настроен неврон за OR
w1, w2, b = 1, 1, -0.5
for x1 in (0, 1):
    for x2 in (0, 1):
        print(x1, 'OR', x2, '=', 1 if w1*x1 + w2*x2 + b > 0 else 0)`, py`import math
import matplotlib.pyplot as plt

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

zs = [i / 10 for i in range(-80, 81)]
plt.plot(zs, [sigmoid(z) for z in zs], label='sigmoid (logistic regression)')
plt.plot(zs, [1 if z > 0 else 0 for z in zs], '--', label='step (perceptron)')
plt.axhline(0.5, color='gray', lw=0.5)
plt.legend(); plt.title('Activation functions'); plt.xlabel('z')
plt.show()

# A hand-tuned neuron for OR
w1, w2, b = 1, 1, -0.5
for x1 in (0, 1):
    for x2 in (0, 1):
        print(x1, 'OR', x2, '=', 1 if w1*x1 + w2*x2 + b > 0 else 0)`)
      },
      quiz: [
        { q: L('Какво се случва с теглата, ако перцептронът е познал?', 'What happens to the weights if the perceptron is right?'), options: [L('Удвояват се', 'They double'), L('Не се променят', 'They do not change'), L('Нулират се', 'They reset to zero'), L('Сменят знака', 'They flip sign')], answer: 1, explain: L('Грешката е 0 → корекцията е 0.', 'The error is 0 → the correction is 0.') },
        { q: L('Коя задача един перцептрон НЕ може да научи?', 'Which task can a single perceptron NOT learn?'), options: ['AND', 'OR', 'XOR', 'NOT'], answer: 2, explain: L('XOR не е линейно разделим.', 'XOR is not linearly separable.') },
        { q: L('Какво връща сигмоидата?', 'What does the sigmoid return?'), options: [L('Само 0 или 1', 'Only 0 or 1'), L('Число между 0 и 1 (вероятност)', 'A number between 0 and 1 (a probability)'), L('Отрицателни числа', 'Negative numbers'), L('Цели числа', 'Integers')], answer: 1, explain: L('Гладка функция с изход в (0, 1).', 'A smooth function with output in (0, 1).') },
        { q: L('Какво решава проблема с XOR?', 'What solves the XOR problem?'), options: [L('По-голям learning rate', 'A larger learning rate'), L('Скрити слоеве (многослойна мрежа)', 'Hidden layers (a multi-layer network)'), L('Повече епохи', 'More epochs'), L('Нулеви тегла', 'Zero weights')], answer: 1, explain: L('Многослойните мрежи могат да учат нелинейни граници.', 'Multi-layer networks can learn non-linear boundaries.') }
      ],
      challenge: {
        task: L(md`Обучи перцептрон! Напиши:
1. \`predict(w, b, x)\` → 1 ако \`w·x + b > 0\`, иначе 0 (\`w\` и \`x\` са списъци)
2. \`train_perceptron(data, epochs=20, lr=0.1)\` → връща \`(w, b)\`; започни с нулеви тегла; \`data\` е списък от \`(x, цел)\`.

Тестът ще го обучи на **AND** и **OR** и ще провери, че познава всички 4 случая.`, md`Train a perceptron! Write:
1. \`predict(w, b, x)\` → 1 if \`w·x + b > 0\`, otherwise 0 (\`w\` and \`x\` are lists)
2. \`train_perceptron(data, epochs=20, lr=0.1)\` → returns \`(w, b)\`; start from zero weights; \`data\` is a list of \`(x, target)\`.

The test trains it on **AND** and **OR** and checks that it gets all 4 cases right.`),
        starter: py`def predict(w, b, x):
    return 0

def train_perceptron(data, epochs=20, lr=0.1):
    n = len(data[0][0])
    w = [0.0] * n
    b = 0.0
    return w, b

AND = [([0, 0], 0), ([0, 1], 0), ([1, 0], 0), ([1, 1], 1)]
w, b = train_perceptron(AND)
print(w, b, [predict(w, b, x) for x, _ in AND])`,
        solution: py`def predict(w, b, x):
    z = sum(wi * xi for wi, xi in zip(w, x)) + b
    return 1 if z > 0 else 0

def train_perceptron(data, epochs=20, lr=0.1):
    n = len(data[0][0])
    w = [0.0] * n
    b = 0.0
    for _ in range(epochs):
        for x, target in data:
            err = target - predict(w, b, x)
            w = [wi + lr * err * xi for wi, xi in zip(w, x)]
            b += lr * err
    return w, b

AND = [([0, 0], 0), ([0, 1], 0), ([1, 0], 0), ([1, 1], 1)]
w, b = train_perceptron(AND)
print(w, b, [predict(w, b, x) for x, _ in AND])`,
        hints: [L('predict: z = сбор от wi * xi + b.', 'predict: z = sum of wi * xi, plus b.'), L('В обучението: err = target - predict(...); после обнови всяко wi и b.', 'In training: err = target - predict(...); then update every wi and b.')],
        tests: [
          { name: 'predict', code: py`assert predict([1, 1], -1.5, [1, 1]) == 1 and predict([1, 1], -1.5, [1, 0]) == 0` },
          { name: L('научава AND', 'learns AND'), code: py`w, b = train_perceptron(AND); assert [predict(w, b, x) for x, _ in AND] == [0, 0, 0, 1], f'w={w}, b={b}'` },
          { name: L('научава OR', 'learns OR'), code: py`OR = [([0,0],0),([0,1],1),([1,0],1),([1,1],1)]; w, b = train_perceptron(OR); assert [predict(w, b, x) for x, _ in OR] == [0, 1, 1, 1]` },
          { name: L('нулеви начални тегла', 'zero initial weights'), code: py`w, b = train_perceptron(AND, epochs=0); assert w == [0.0, 0.0] and b == 0.0` }
        ]
      }
    }
  ]
}
