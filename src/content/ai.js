// Свят 5 — Изкуствен интелект
// Източници: K. Gaurav „Building AI Agents with Python“ (2026);
// B. Tuckfield „Dive Into Data Science“ (2023, гл. 5–7: класификация, k-NN, невронни мрежи, клъстеризация)
const py = String.raw

export default {
  id: 'ai',
  title: 'Кулата на AI',
  subtitle: 'Агенти, инструменти, памет, търсене, машинно обучение',
  icon: 'smart_toy',
  emoji: '🤖',
  color: '#ff7eb6',
  unlockStars: 24,
  books: ['K. Gaurav — Building AI Agents with Python (2026)', 'B. Tuckfield — Dive Into Data Science (2023)'],
  levels: [
    {
      id: 'agent-loop',
      title: 'Първият агент',
      emoji: '🧠',
      xp: 80,
      source: 'Gaurav, гл. 1 „What Is an AI Agent?“ и гл. 4 „Your First Agent Loop“',
      theory: `
**AI агентът** е програма, която използва езиков модел не само да пише текст, а да **решава какво да направи**, да **действа** (търси, чете файлове, смята, пуска код), да **наблюдава** резултата и да **продължава**, докато задачата е готова.

Сърцето на всеки агент е **цикълът**:

\`\`\`
мисли (decide) → действай (act) → наблюдавай (observe) → повтори
\`\`\`

Две неща са задължителни:
1. **Условие за спиране** — агентът казва „готово“.
2. **Ограничение на стъпките (max_steps)** — предпазител, за да не върти безкрайно (и да не харчи пари за API!).

Агентът **не следва сценарий** — реагира на текущото състояние. Замени \`decide\` с езиков модел, а \`act\` — с истински инструменти, и получаваш агентите от книгата на Gaurav.

**Кога НЕ ти трябва агент:** когато процедурата е фиксирана (ползвай обикновен workflow) или когато грешно действие е скъпо и необратимо без човешко одобрение.
`,
      example: {
        code: py`# Агент-играчка: стига до целево число (идея от Gaurav, гл. 1)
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

run(0, 10)`
      },
      quiz: [
        { q: 'Кои са трите фази на агентния цикъл?', options: ['Вход, изход, грешка', 'Мисли, действай, наблюдавай', 'Компилирай, тествай, пусни', 'Чети, пиши, трий'], answer: 1, explain: 'Решение → действие → наблюдение на резултата, отново и отново.' },
        { q: 'Защо е нужен max_steps?', options: ['За по-голяма точност', 'Предпазител срещу безкраен цикъл и разходи', 'Изискване на Python', 'За паметта'], answer: 1, explain: 'Агентът може да не стигне „done“ — ограничението го спира.' },
        { q: 'Кога агент НЕ е добър избор?', options: ['При изследователски задачи', 'При фиксирана, известна процедура', 'Когато трябват няколко инструмента', 'При отворени въпроси'], answer: 1, explain: 'Ако стъпките са известни, обикновен workflow е по-прост и надежден.' }
      ],
      challenge: {
        task: `Напиши \`run_agent(start, target, max_steps)\`, която използва \`decide\` и \`act\` (дадени) и връща **кортеж** \`(крайна_стойност, история)\`, където историята е **списък от решенията** (вкл. последното \`'done'\`, ако е достигнато).

Ако стъпките свършат преди \`'done'\` — върни каквото имаш (без \`'done'\` в историята).`,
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
        hints: ['for _ in range(max_steps): решение → добави в history → ако done, break → иначе act.'],
        tests: [
          { name: '0 → 10', code: py`v, h = run_agent(0, 10); assert v == 10 and h == ['add', 'add', 'add', 'add', 'subtract', 'subtract', 'done'], f'получих {(v, h)}'` },
          { name: 'вече на целта', code: py`assert run_agent(5, 5) == (5, ['done'])` },
          { name: 'max_steps', code: py`v, h = run_agent(0, 100, max_steps=3); assert h == ['add'] * 3 and v == 9, f'получих {(v, h)}'` }
        ]
      }
    },
    {
      id: 'tools',
      title: 'Кутия с инструменти',
      emoji: '🧰',
      xp: 90,
      source: 'Gaurav, гл. 5 „Giving Agents Tools“ и гл. 12 „Safety, Guardrails“',
      theory: `
Езиковият модел сам не може да смята точно, да чете файлове или да проверява времето. Даваме му **инструменти (tools)**.

**Как работи:**
1. Описваме всеки инструмент: **име, описание, параметри** (схема).
2. Моделът отговаря не с текст, а с **заявка за инструмент**: \`{"name": "calculator", "args": {"a": 2, "b": 3}}\`.
3. **Нашият код** намира функцията в **регистъра** (речник име → функция), извиква я и връща резултата на модела.

**Златни правила (Gaurav):**
- Моделът може да поиска **несъществуващ** инструмент или **грешни аргументи** → върни ясно съобщение за грешка, **не** чупи програмата. Моделът ще се поправи.
- **Никога** не изпълнявай произволен код от модела без пясъчник.
- Опасни действия (изтриване, плащане) → **човешко одобрение**.
- Описанията на инструментите са част от промпта — пиши ги ясно!
`,
      example: {
        code: py`import json, math

def calculator(expression: str) -> str:
    """Смята прост математически израз."""
    allowed = {k: getattr(math, k) for k in ['sqrt', 'sin', 'cos', 'pi']}
    return str(eval(expression, {'__builtins__': {}}, allowed))

def get_weather(city: str) -> str:
    """Връща (измислено) време за град."""
    return {'София': '12°C, облачно', 'Варна': '17°C, слънчево'}.get(city, 'няма данни')

TOOLS = {'calculator': calculator, 'get_weather': get_weather}

# Така би изглеждал отговорът на модела:
model_reply = '{"name": "calculator", "args": {"expression": "sqrt(2) * 10"}}'
call = json.loads(model_reply)
result = TOOLS[call['name']](**call['args'])
print('Инструмент:', call['name'], '→', result)

for name, fn in TOOLS.items():
    print(f'- {name}: {fn.__doc__}')`
      },
      quiz: [
        { q: 'Какво прави моделът, когато иска да ползва инструмент?', options: ['Сам изпълнява кода', 'Връща структурирана заявка (име + аргументи)', 'Изпраща имейл', 'Нищо'], answer: 1, explain: 'Твоят код изпълнява инструмента и връща резултата.' },
        { q: 'Какво да направиш, ако моделът поиска несъществуващ инструмент?', options: ['Да спреш програмата', 'Да върнеш ясно съобщение за грешка към модела', 'Да игнорираш тихо', 'Да рестартираш компютъра'], answer: 1, explain: 'Моделът вижда грешката и може да опита отново правилно.' },
        { q: 'Кога е нужно човешко одобрение?', options: ['Винаги', 'При опасни или необратими действия', 'Никога', 'Само при калкулатор'], answer: 1, explain: 'Guardrails: човек в цикъла за рискови стъпки.' }
      ],
      challenge: {
        task: `Напиши \`call_tool(registry, call)\`, където \`call\` е речник \`{'name': ..., 'args': {...}}\`:
- ако инструментът **не съществува** → върни \`'Грешка: непознат инструмент <име>'\`
- ако извикването хвърли изключение (напр. грешни аргументи) → върни \`'Грешка: <съобщение>'\`
- иначе → върни резултата **като низ** (\`str(...)\`)`,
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
        solution: py`def add(a, b):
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
print(call_tool(REGISTRY, {'name': 'fly', 'args': {}}))`,
        hints: ['Провери с if name not in registry.', 'Обвий извикването в try/except Exception as e.'],
        tests: [
          { name: 'add', code: py`assert call_tool(REGISTRY, {'name': 'add', 'args': {'a': 2, 'b': 3}}) == '5'` },
          { name: 'shout', code: py`assert call_tool(REGISTRY, {'name': 'shout', 'args': {'text': 'здрасти'}}) == 'ЗДРАСТИ!'` },
          { name: 'непознат', code: py`r = call_tool(REGISTRY, {'name': 'fly', 'args': {}}); assert r == 'Грешка: непознат инструмент fly', f'получих {r!r}'` },
          { name: 'грешни аргументи', code: py`r = call_tool(REGISTRY, {'name': 'add', 'args': {'x': 1}}); assert isinstance(r, str) and r.startswith('Грешка:'), f'получих {r!r}'` }
        ]
      }
    },
    {
      id: 'memory',
      title: 'Паметта на агента',
      emoji: '🧩',
      xp: 90,
      source: 'Gaurav, гл. 6 „Memory and State“',
      theory: `
„Агент без памет е златна рибка с кутия инструменти.“ — Gaurav

**Краткосрочна памет** — списъкът \`messages\` за текущата задача: какво е поискал потребителят, какво е направил агентът, какво са върнали инструментите. Изчезва, когато програмата спре.

**Дългосрочна памет** — информация **извън** разговора (файл, база данни): предпочитания, минали решения, научени факти.

Самият модел няма нито една от двете — **и двете са отговорност на твоя код**.

**Проблемът с контекстния прозорец:** всеки модел има лимит колко текст вижда наведнъж. Дългата история означава:
- **цена** — всяка стъпка изпраща цялата история отново
- **бавност** — повече вход
- **разсейване** — важното се губи в шума

**Решения:** пази **системното съобщение** + последните N съобщения (плъзгащ се прозорец), или **обобщавай** старите части.
`,
      example: {
        code: py`import json

messages = [
    {'role': 'system', 'content': 'Ти си полезен асистент по Python.'},
    {'role': 'user', 'content': 'Какво е списък?'},
    {'role': 'assistant', 'content': 'Подредена колекция...'},
    {'role': 'user', 'content': 'А речник?'},
    {'role': 'assistant', 'content': 'Двойки ключ-стойност...'},
    {'role': 'user', 'content': 'Покажи пример с речник.'},
]
total_chars = sum(len(m['content']) for m in messages)
print('Съобщения:', len(messages), ' символи:', total_chars)

# „Дългосрочна памет“ — бележник, който оцелява между пускания
notebook = {'любим_език': 'Python', 'ниво': 'начинаещ'}
saved = json.dumps(notebook, ensure_ascii=False)
print('Записано:', saved)
print('Прочетено:', json.loads(saved)['любим_език'])`
      },
      quiz: [
        { q: 'Какво е краткосрочната памет на агента?', options: ['База данни', 'Списъкът със съобщения за текущата задача', 'Теглата на модела', 'Кешът на браузъра'], answer: 1, explain: 'Тя изчезва, когато задачата/програмата приключи.' },
        { q: 'Защо дългата история е проблем?', options: ['Не е проблем', 'Цена, бавност и разсейване на модела', 'Python не поддържа дълги списъци', 'Само заради паметта на RAM'], answer: 1, explain: 'Всяка стъпка изпраща цялата история отново.' },
        { q: 'Кое съобщение обикновено НЕ бива да се изтрива при подрязване?', options: ['Най-старото потребителско', 'Системното', 'Последното', 'Нито едно'], answer: 1, explain: 'Системното съобщение задава ролята и правилата на агента.' }
      ],
      challenge: {
        task: `Напиши \`trim_history(messages, max_messages)\`, която връща **нов** списък:
- **запазва всички** съобщения с \`role == 'system'\` (в началото, в оригиналния им ред)
- плюс **последните** \`max_messages\` не-системни съобщения
- **не променя** оригиналния списък`,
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
        hints: ['Раздели на системни и останали с два list comprehension.', 'Внимавай: rest[-0:] връща ЦЕЛИЯ списък — обработи max_messages == 0 отделно.'],
        tests: [
          { name: 'S + последните 3', code: py`r = [m['content'] for m in trim_history(msgs, 3)]; assert r == ['S', '7', '8', '9'], f'получих {r}'` },
          { name: 'не мутира', code: py`before = len(msgs); trim_history(msgs, 2); assert len(msgs) == before, 'оригиналният списък се промени'` },
          { name: 'max = 0', code: py`assert [m['content'] for m in trim_history(msgs, 0)] == ['S']` },
          { name: 'по-малко от лимита', code: py`short = msgs[:3]; assert trim_history(short, 10) == short` }
        ]
      }
    },
    {
      id: 'rag',
      title: 'Търсачът (RAG)',
      emoji: '🔎',
      xp: 100,
      source: 'Gaurav, гл. 7 „Retrieval: Teaching Agents Your Data“',
      theory: `
„Моделът познава интернет. Не познава наръчника на твоята фирма.“ — Gaurav

**RAG (Retrieval-Augmented Generation):**

\`\`\`
въпрос → търсене в твоите документи → най-подходящите пасажи → моделът ги чете → обоснован отговор
\`\`\`

Стъпки:
1. **Нарязване (chunking)** на документите на парчета.
2. **Индекс** — по ключови думи или чрез **вграждания (embeddings)**: всяко парче става вектор от числа, който улавя смисъла.
3. **Сходство** — най-често **косинусово**:

\`\`\`
cos(a, b) = (a · b) / (|a| · |b|)      ∈ [-1, 1]
\`\`\`

4. Върни **top-k** резултата — с **цитати**, за да се провери откъде е отговорът.

Ключовото търсене хваща точни термини (кодове, имена), векторите — перифрази. Най-добрите системи ползват **хибрид**.
`,
      example: {
        code: py`import math
from collections import Counter

docs = [
    'Отпуската се заявява поне две седмици предварително.',
    'Служителите получават карта за спорт и храна.',
    'Работното време е от 9 до 18 часа, с гъвкаво начало.',
    'Заявка за отпуска се одобрява от прекия ръководител.',
]

def vec(text):
    words = [w.strip('.,').lower() for w in text.split()]
    return Counter(words)

def cosine(a, b):
    dot = sum(a[k] * b.get(k, 0) for k in a)
    na = math.sqrt(sum(v * v for v in a.values()))
    nb = math.sqrt(sum(v * v for v in b.values()))
    return dot / (na * nb) if na and nb else 0.0

q = vec('как да заявя отпуска')
for score, i in sorted(((cosine(q, vec(d)), i) for i, d in enumerate(docs)), reverse=True)[:2]:
    print(f'[{i}] {score:.2f}  {docs[i]}')`
      },
      quiz: [
        { q: 'Какво решава RAG?', options: ['Прави модела по-бърз', 'Дава на модела достъп до твоите документи', 'Обучава модела наново', 'Превежда текст'], answer: 1, explain: 'Подаваш само релевантните пасажи като контекст.' },
        { q: 'Каква е косинусовата прилика на два еднакви ненулеви вектора?', options: ['0', '1', '-1', 'Зависи от дължината'], answer: 1, explain: 'Ъгълът е 0, cos 0 = 1.' },
        { q: 'Защо е добре RAG да връща цитати?', options: ['За красота', 'За да може човек да провери източника', 'Изискване на Python', 'За по-малко токени'], answer: 1, explain: 'Обоснованият отговор трябва да е проверим.' }
      ],
      challenge: {
        task: `Напиши:
1. \`cosine(a, b)\` — косинусова прилика на два речника дума→брой (0.0, ако някой е празен)
2. \`search(docs, query, k)\` — връща списък с **индексите** на k-те най-подходящи документа (по намаляваща прилика; при равенство — по-малкият индекс първи). Използвай дадената \`vec\`.`,
        starter: py`import math
from collections import Counter

def vec(text):
    return Counter(w.strip('.,?!').lower() for w in text.split())

def cosine(a, b):
    return 0.0

def search(docs, query, k):
    return []

docs = ['котката спи на дивана', 'кучето лае', 'котката и кучето играят', 'времето е хубаво']
print(search(docs, 'къде спи котката', 2))`,
        solution: py`import math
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
print(search(docs, 'къде спи котката', 2))`,
        hints: ['Скаларно произведение: сбор от a[w] * b.get(w, 0).', 'Сортирай двойки (-прилика, индекс) — така равенствата се решават по индекс.'],
        tests: [
          { name: 'еднакви', code: py`v = vec('а б в'); assert abs(cosine(v, v) - 1) < 1e-12` },
          { name: 'без общи думи', code: py`assert cosine(vec('а б'), vec('в г')) == 0` },
          { name: 'празен', code: py`assert cosine(vec(''), vec('а')) == 0.0` },
          { name: 'търсене', code: py`r = search(docs, 'къде спи котката', 2); assert r == [0, 2], f'получих {r}'` },
          { name: 'k = 1', code: py`assert search(docs, 'лае кучето', 1) == [1]` }
        ]
      }
    },
    {
      id: 'knn',
      title: 'Съседите знаят (k-NN)',
      emoji: '🏘️',
      xp: 100,
      source: 'Tuckfield, гл. 6 „Supervised Learning“ (k-Nearest Neighbors)',
      theory: `
**Обучение с учител (supervised learning):** имаме примери с **известен отговор** (етикет) и искаме да предскажем отговора за нови примери.

**k най-близки съседи (k-NN)** — може би най-интуитивният алгоритъм:
1. Пресметни **разстоянието** от новата точка до всички обучаващи точки (евклидово: \`√Σ(aᵢ − bᵢ)²\`).
2. Вземи **k-те най-близки**.
3. **Класификация:** най-често срещаният етикет сред тях (гласуване). **Регресия:** средното на стойностите им.

Избор на k: малко k → чувствителен към шум; голямо k → твърде „гладък“. Нечетно k избягва равенства при 2 класа.

Tuckfield сравнява k-NN с **дървета на решенията, случайни гори и невронни мрежи** — всички се учат от примери. В \`sklearn\`: \`KNeighborsClassifier(n_neighbors=5).fit(X, y).predict(...)\`.
`,
      example: {
        code: py`import math
from collections import Counter
import matplotlib.pyplot as plt

# (височина см, тегло кг) → вид куче
train = [((30, 5), 'чихуахуа'), ((35, 7), 'чихуахуа'), ((28, 4), 'чихуахуа'),
         ((60, 30), 'лабрадор'), ((58, 28), 'лабрадор'), ((62, 34), 'лабрадор'),
         ((45, 15), 'бигъл'), ((40, 12), 'бигъл'), ((42, 14), 'бигъл')]

def dist(a, b):
    return math.dist(a, b)

new = (44, 16)
near = sorted(train, key=lambda t: dist(t[0], new))[:3]
print('Най-близки:', near)
print('Предсказание:', Counter(lbl for _, lbl in near).most_common(1)[0][0])

colors = {'чихуахуа': 'tab:orange', 'лабрадор': 'tab:blue', 'бигъл': 'tab:green'}
for (x, y), lbl in train:
    plt.scatter(x, y, c=colors[lbl], s=60)
plt.scatter(*new, marker='*', s=300, c='black')
plt.xlabel('височина'); plt.ylabel('тегло'); plt.title('k-NN: кой е новият?')
plt.show()`
      },
      quiz: [
        { q: 'Какво е „обучение с учител“?', options: ['Обучение без данни', 'Учене от примери с известни отговори', 'Групиране без етикети', 'Само невронни мрежи'], answer: 1, explain: 'Етикетите са „учителят“.' },
        { q: 'Как k-NN класифицира нова точка?', options: ['Средно на всички точки', 'Гласуване на k-те най-близки съседи', 'Случайно', 'По първата точка'], answer: 1, explain: 'Мнозинството сред съседите печели.' },
        { q: 'Защо често се избира нечетно k при 2 класа?', options: ['По-бързо е', 'Избягва равен вот', 'Изискване на sklearn', 'По-малко памет'], answer: 1, explain: 'При 2 класа и нечетно k няма равенство.' }
      ],
      challenge: {
        task: `Напиши \`knn_predict(train, point, k)\`, където \`train\` е списък от двойки \`((x, y, ...), етикет)\`.
- сортирай по **евклидово** разстояние до \`point\`
- вземи първите k и върни **най-честия етикет**
- при равенство в гласуването → етикетът на **най-близкия** съсед сред равните`,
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
    for _, lbl in near:              # най-близкият сред равните
        if votes[lbl] == best:
            return lbl

train = [((1, 1), 'A'), ((1, 2), 'A'), ((2, 1), 'A'),
         ((6, 6), 'B'), ((7, 6), 'B'), ((6, 7), 'B')]
print(knn_predict(train, (2, 2), 3))
print(knn_predict(train, (5, 5), 3))`,
        hints: ['sorted(train, key=lambda t: math.dist(t[0], point))[:k]', 'Counter брои гласовете; обходи съседите по ред, за да решиш равенство.'],
        tests: [
          { name: 'клас A', code: py`assert knn_predict(train, (2, 2), 3) == 'A'` },
          { name: 'клас B', code: py`assert knn_predict(train, (5, 5), 3) == 'B'` },
          { name: 'k = 1', code: py`assert knn_predict(train, (6.9, 6.1), 1) == 'B'` },
          { name: 'равен вот', code: py`t = [((0,), 'X'), ((3,), 'Y')]; assert knn_predict(t, (1,), 2) == 'X', 'при равен вот печели по-близкият'` }
        ]
      }
    },
    {
      id: 'perceptron',
      title: 'БОС: Първият неврон',
      emoji: '🧬',
      boss: true,
      xp: 170,
      source: 'Tuckfield, гл. 5 „Binary Classification“ (Logistic Regression) и гл. 6 (Neural Networks)',
      theory: `
**Изкуственият неврон (перцептрон)** е тухлата на невронните мрежи:

\`\`\`
z = w₁·x₁ + w₂·x₂ + b
изход = 1, ако z > 0, иначе 0
\`\`\`

**Обучение** (правило на перцептрона) — за всеки пример:

\`\`\`
грешка = цел - изход
wᵢ ← wᵢ + lr · грешка · xᵢ
b  ← b  + lr · грешка
\`\`\`

Ако предсказанието е вярно, грешката е 0 и нищо не се променя. Повтаряме няколко **епохи** (минавания през данните).

Перцептронът научава **линейно разделими** задачи като AND и OR, но **не и XOR** — за него трябват скрити слоеве (истинска невронна мрежа).

**Логистичната регресия** (Tuckfield) е „мекият“ братовчед: вместо стъпаловидна функция ползва **сигмоида** \`1/(1+e⁻ᶻ)\` и дава **вероятност** (напр. риск клиент да напусне).
`,
      example: {
        code: py`import math
import matplotlib.pyplot as plt

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

zs = [i / 10 for i in range(-80, 81)]
plt.plot(zs, [sigmoid(z) for z in zs], label='сигмоида (логистична)')
plt.plot(zs, [1 if z > 0 else 0 for z in zs], '--', label='стъпка (перцептрон)')
plt.axhline(0.5, color='gray', lw=0.5)
plt.legend(); plt.title('Функции на активиране'); plt.xlabel('z')
plt.show()

# Ръчно настроен неврон за OR
w1, w2, b = 1, 1, -0.5
for x1 in (0, 1):
    for x2 in (0, 1):
        print(x1, 'OR', x2, '=', 1 if w1*x1 + w2*x2 + b > 0 else 0)`
      },
      quiz: [
        { q: 'Какво се случва с теглата, ако перцептронът е познал?', options: ['Удвояват се', 'Не се променят', 'Нулират се', 'Сменят знака'], answer: 1, explain: 'Грешката е 0 → корекцията е 0.' },
        { q: 'Коя задача един перцептрон НЕ може да научи?', options: ['AND', 'OR', 'XOR', 'NOT'], answer: 2, explain: 'XOR не е линейно разделим.' },
        { q: 'Какво връща сигмоидата?', options: ['Само 0 или 1', 'Число между 0 и 1 (вероятност)', 'Отрицателни числа', 'Цели числа'], answer: 1, explain: 'Гладка функция с изход в (0, 1).' }
      ],
      challenge: {
        task: `Обучи перцептрон! Напиши:
1. \`predict(w, b, x)\` → 1 ако \`w·x + b > 0\`, иначе 0 (\`w\` и \`x\` са списъци)
2. \`train_perceptron(data, epochs=20, lr=0.1)\` → връща \`(w, b)\`; започни с нулеви тегла; \`data\` е списък от \`(x, цел)\`.

Тестът ще го обучи на **AND** и **OR** и ще провери, че познава всички 4 случая.`,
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
        hints: ['predict: z = сбор от wi * xi + b.', 'В обучението: err = target - predict(...); после обнови всяко wi и b.'],
        tests: [
          { name: 'predict', code: py`assert predict([1, 1], -1.5, [1, 1]) == 1 and predict([1, 1], -1.5, [1, 0]) == 0` },
          { name: 'научава AND', code: py`w, b = train_perceptron(AND); assert [predict(w, b, x) for x, _ in AND] == [0, 0, 0, 1], f'w={w}, b={b}'` },
          { name: 'научава OR', code: py`OR = [([0,0],0),([0,1],1),([1,0],1),([1,1],1)]; w, b = train_perceptron(OR); assert [predict(w, b, x) for x, _ in OR] == [0, 1, 1, 1]` },
          { name: 'нулеви начални тегла', code: py`w, b = train_perceptron(AND, epochs=0); assert w == [0.0, 0.0] and b == 0.0` }
        ]
      }
    }
  ]
}
