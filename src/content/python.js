// Свят 1 — Основи на Python
// Източници: M. McGrath „Python in easy steps“ (3rd ed., 2025); M. Inden „Python Challenges“ (2022)
const py = String.raw

export default {
  id: 'python',
  title: 'Остров Python',
  subtitle: 'Променливи, цикли, функции и обекти',
  icon: 'terminal',
  emoji: '🐍',
  color: '#4b8bbe',
  unlockStars: 0,
  books: ['M. McGrath — Python in easy steps (2025)', 'M. Inden — Python Challenges (2022)'],
  levels: [
    {
      id: 'hello',
      title: 'Здравей, Python!',
      emoji: '👋',
      xp: 50,
      source: 'McGrath, гл. 1 „Getting started“',
      theory: `
Python е език, в който **четливостта е на първо място**. Блоковете код се определят от **отстъпа** (интервали), а не от скоби.

**Функцията \`print()\`** извежда текст. Низовете се пишат в единични \`'...'\` или двойни \`"..."\` кавички — но не смесено.

**Променливата** е име за стойност в паметта. Създава се с \`=\` (присвояване) и **трябва да получи начална стойност**, иначе ще видиш \`NameError\`. Python е **динамично типизиран** — една и съща променлива може да пази число, текст или \`True\`/\`False\`.

- \`a, b, c = 1, 2, 3\` — няколко променливи наведнъж
- \`print('A', 'B', sep=' * ', end='!\\n')\` — собствен разделител и край на реда
- \`input('Въпрос: ')\` — чете ред от потребителя **винаги като текст**
- \`#\` започва коментар до края на реда

Три вида грешки: **синтактична** (кодът не следва правилата), **по време на изпълнение** (напр. грешно име на променлива) и **семантична** (кодът работи, но прави не това, което искаш).
`,
      example: {
        code: py`# Първата ти програма
greeting = 'Здравей, свят!'
print(greeting)

var = 8          # цяло число
print(var, type(var))
var = 3.142      # дробно число
print(var, type(var))
var = True       # булева стойност
print(var, type(var))

user = input('Как се казваш? ')
print('Добре дошъл,', user)
print('Python', 'е', 'забавен', sep=' * ', end='!\n')`,
        stdin: 'Мария'
      },
      quiz: [
        { q: 'Какво определя блоковете код в Python?', options: ['Фигурни скоби { }', 'Отстъпът (интервалите)', 'Думите begin/end', 'Точка и запетая'], answer: 1, explain: 'Python групира команди чрез еднакъв отстъп — т.нар. „offside rule“.' },
        { q: 'Какъв тип връща input(), ако въведеш 42?', options: ['int', 'float', 'str', 'bool'], answer: 2, explain: 'input() винаги връща низ (str). За число използвай int(...) или float(...).' },
        { q: 'print(titel) при променлива title — каква грешка?', options: ['SyntaxError', 'NameError по време на изпълнение', 'Семантична грешка', 'Няма грешка'], answer: 1, explain: 'Името titel не съществува → NameError, грешка по време на изпълнение.' }
      ],
      challenge: {
        task: `Напиши функция \`greet(name)\`, която **връща** (с \`return\`, не \`print\`) текста \`Здравей, <име>!\`.

Пример: \`greet('Ана')\` → \`'Здравей, Ана!'\``,
        starter: py`def greet(name):
    # върни поздрав с името
    pass

print(greet('Ана'))`,
        solution: py`def greet(name):
    return 'Здравей, ' + name + '!'

print(greet('Ана'))`,
        hints: ['Свържи низове с оператора +.', "Може и с f-низ: f'Здравей, {name}!'"],
        tests: [
          { name: "greet('Ана')", code: py`r = greet('Ана'); assert r == 'Здравей, Ана!', f'Очаквах "Здравей, Ана!", получих {r!r}'` },
          { name: "greet('Python')", code: py`assert greet('Python') == 'Здравей, Python!'` },
          { name: 'връща низ', code: py`assert isinstance(greet('X'), str), 'Функцията трябва да връща (return) низ'` }
        ]
      }
    },
    {
      id: 'operators',
      title: 'Оператори и типове',
      emoji: '➗',
      xp: 60,
      source: 'McGrath, гл. 2 „Performing operations“',
      theory: `
**Аритметика:** \`+  -  *  /\` и още три важни оператора:
- \`//\` — **целочислено деление** (отрязва дробната част): \`7 // 2\` → \`3\`
- \`%\` — **остатък** (модул): \`7 % 2\` → \`1\` — удобно за проверка четно/нечетно
- \`**\` — **степен**: \`2 ** 10\` → \`1024\`

**Съкратено присвояване:** \`a += b\` е същото като \`a = a + b\` (има и \`-=, *=, /=, //=, %=, **=\`).

**Сравнения** връщат \`True\`/\`False\`: \`== != > < >= <=\`. Не бъркай \`=\` (присвояване) с \`==\` (сравнение)!

**Логика:** \`and\`, \`or\`, \`not\`. **Условен израз:** \`'четно' if n % 2 == 0 else 'нечетно'\`.

**Приоритет:** \`3 * 8 + 4\` е 28, а не 36. Когато се съмняваш — **слагай скоби**.

**Преобразуване (casting):** \`int('8') + int('4')\` → 12, но \`'8' + '4'\` → \`'84'\`. Функцията \`type(x)\` показва типа.
`,
      example: {
        code: py`a, b = 17, 5
print('Деление:', a / b)
print('Целочислено:', a // b)
print('Остатък:', a % b)
print('Степен:', a ** 2)

print('Приоритет:', 3 * 8 + 4, 'срещу', 3 * (8 + 4))
print('Текст + текст:', '8' + '4')
print('Число + число:', int('8') + int('4'))

n = 7
print(n, 'е', 'четно' if n % 2 == 0 else 'нечетно')

# размяна на стойности без трета променлива (с XOR)
x, y = 10, 5
x = x ^ y; y = x ^ y; x = x ^ y
print('x =', x, 'y =', y)`
      },
      quiz: [
        { q: 'Колко е 17 // 5 ?', options: ['3.4', '3', '2', '4'], answer: 1, explain: '// дели и отрязва дробната част: 17/5 = 3.4 → 3.' },
        { q: 'Колко е 17 % 5 ?', options: ['3', '2', '0.4', '12'], answer: 1, explain: '17 = 3·5 + 2, остатъкът е 2.' },
        { q: "Какво дава '8' + '4' ?", options: ['12', "'84'", 'TypeError', "'12'"], answer: 1, explain: 'Сборът на два низа ги слепва (конкатенация).' },
        { q: 'Колко е 2 + 3 * 4 ** 2 ?', options: ['400', '50', '98', '200'], answer: 1, explain: 'Първо ** (16), после * (48), накрая + → 50.' }
      ],
      challenge: {
        task: `Напиши функция \`to_hms(seconds)\`, която превръща секунди в кортеж \`(часове, минути, секунди)\`.

Пример: \`to_hms(3725)\` → \`(1, 2, 5)\`

💡 Ползвай \`//\` и \`%\`.`,
        starter: py`def to_hms(seconds):
    h = 0
    m = 0
    s = 0
    return (h, m, s)

print(to_hms(3725))`,
        solution: py`def to_hms(seconds):
    h = seconds // 3600
    m = seconds % 3600 // 60
    s = seconds % 60
    return (h, m, s)

print(to_hms(3725))`,
        hints: ['Часовете са seconds // 3600.', 'Остатъкът след часовете е seconds % 3600; раздели го на 60 за минутите.'],
        tests: [
          { name: 'to_hms(3725)', code: py`r = to_hms(3725); assert r == (1, 2, 5), f'получих {r}'` },
          { name: 'to_hms(59)', code: py`assert to_hms(59) == (0, 0, 59)` },
          { name: 'to_hms(86399)', code: py`assert to_hms(86399) == (23, 59, 59)` },
          { name: 'to_hms(0)', code: py`assert to_hms(0) == (0, 0, 0)` }
        ]
      }
    },
    {
      id: 'flow',
      title: 'Решения и цикли',
      emoji: '🔁',
      xp: 70,
      source: 'McGrath, гл. 3 „Making statements“',
      theory: `
**if / elif / else** — разклонение според условие. След условието има **двоеточие**, а командите под него са с **отстъп**.

**match / case** — сравнява стойност с няколко шаблона (като switch в други езици).

**while** повтаря, докато условието е \`True\`. Вътре трябва нещо да променя условието, иначе получаваш **безкраен цикъл** (тук програмата ще бъде спряна след 12 s).

**for** обхожда всеки елемент на списък, низ, речник…
- \`range(5)\` → 0,1,2,3,4 · \`range(1, 5)\` → 1..4 · \`range(1, 14, 4)\` → 1,5,9,13
- \`enumerate(lst)\` дава двойки (индекс, стойност)
- \`zip(a, b)\` върви по два списъка едновременно

**break** прекъсва целия цикъл, **continue** пропуска само текущата итерация, **pass** не прави нищо (заместител).
`,
      example: {
        code: py`num = 7
if num > 5:
    print('Повече от 5')
elif num < 5:
    print('По-малко от 5')
else:
    print('Точно 5')

cmd = 'go'
match cmd.upper():
    case 'GO':
        print('Тръгваме...')
    case 'STOP':
        print('Стоп!')

# Fibonacci с while
a, b = 0, 1
while a < 100:
    print(a, end=' ')
    a, b = b, a + b
print()

for i, letter in enumerate('ABC'):
    print(i, letter)

for i in range(1, 4):
    for j in range(1, 4):
        if j == 2:
            continue
        print(f'i={i} j={j}')`
      },
      quiz: [
        { q: 'Какво генерира range(1, 10, 3)?', options: ['1, 4, 7', '1, 4, 7, 10', '3, 6, 9', '1, 3, 10'], answer: 0, explain: 'Започва от 1, стъпка 3, спира ПРЕДИ 10.' },
        { q: 'Каква е разликата между break и continue?', options: ['Няма разлика', 'break спира целия цикъл, continue — само текущата итерация', 'continue спира целия цикъл', 'break работи само в while'], answer: 1, explain: 'break излиза от цикъла; continue прескача към следващата итерация.' },
        { q: 'Кой оператор започва алтернативно условие в if?', options: ['else if', 'elseif', 'elif', 'case'], answer: 2, explain: 'В Python е elif.' }
      ],
      challenge: {
        task: `Класическото **FizzBuzz**: напиши \`fizzbuzz(n)\`, която връща **списък** от 1 до n, където:
- числата, делими на 3, са заменени с \`'Fizz'\`
- делими на 5 — с \`'Buzz'\`
- делими и на двете — с \`'FizzBuzz'\`
- останалите си остават числа (int)

\`fizzbuzz(5)\` → \`[1, 2, 'Fizz', 4, 'Buzz']\``,
        starter: py`def fizzbuzz(n):
    result = []
    for i in range(1, n + 1):
        result.append(i)
    return result

print(fizzbuzz(15))`,
        solution: py`def fizzbuzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append('FizzBuzz')
        elif i % 3 == 0:
            result.append('Fizz')
        elif i % 5 == 0:
            result.append('Buzz')
        else:
            result.append(i)
    return result

print(fizzbuzz(15))`,
        hints: ['Провери първо делимост на 15 (т.е. на 3 и на 5).', 'Използвай i % 3 == 0.'],
        tests: [
          { name: 'fizzbuzz(5)', code: py`r = fizzbuzz(5); assert r == [1, 2, 'Fizz', 4, 'Buzz'], f'получих {r}'` },
          { name: 'елемент 15', code: py`assert fizzbuzz(15)[-1] == 'FizzBuzz', 'на 15-та позиция трябва да е FizzBuzz'` },
          { name: 'дължина', code: py`assert len(fizzbuzz(30)) == 30` }
        ]
      }
    },
    {
      id: 'strings',
      title: 'Магия с низове',
      emoji: '🔤',
      xp: 70,
      source: 'McGrath, гл. 6 „Managing strings“; Inden, гл. 4 „Strings“',
      theory: `
Низът е **последователност от символи** — можеш да го индексираш и режеш:
- \`s[0]\` — първи символ, \`s[-1]\` — последен
- \`s[2:5]\` — от индекс 2 до 4 (5 не се включва), \`s[::-1]\` — обърнат низ
- \`'P' in 'Python'\` → \`True\` (чувствително към главни/малки)

**Полезни методи:** \`upper() lower() title() capitalize() strip() replace(old, new) split() join() find() count() startswith() isdigit() isalpha()\`

**Форматиране:**
- f-низ: \`f'{name} е на {age} години'\`, с точност: \`f'{pi:.2f}'\`
- \`'{} и {}'.format('a', 'b')\`

**Суров низ** \`r'C:\\Program Files'\` не тълкува \`\\\` като специален символ. Python 3 използва **Unicode**, затова кирилицата работи навсякъде.
`,
      example: {
        code: py`s = 'python в лесни стъпки'
print(s.title())
print(s.upper())
print(s[0], s[-1], s[0:6])
print('обърнат:', s[::-1])
print(s.replace('лесни', 'забавни'))
words = s.split()
print(words, len(words))
print('-'.join(words))

name, score = 'Ива', 97.456
print(f'{name} има {score:.1f} точки')
print('{1} и {0}'.format('бургер', 'картофки'))

for ch in 'Ура':
    print(ch, ord(ch))`
      },
      quiz: [
        { q: "Какво връща 'Python'[1:4]?", options: ["'Pyt'", "'yth'", "'ytho'", "'ython'"], answer: 1, explain: 'Индекси 1, 2, 3 → y, t, h.' },
        { q: "Как се обръща низ s?", options: ['s.reverse()', 's[::-1]', 'reverse(s)', 's[-1:]'], answer: 1, explain: 'Срез със стъпка -1 обхожда отзад напред.' },
        { q: "Какво дава ' a b '.strip()?", options: ["'ab'", "'a b'", "' a b'", "'a b '"], answer: 1, explain: 'strip() маха интервалите само в началото и края.' }
      ],
      challenge: {
        task: `Палиндромът се чете еднакво от двете страни (по Inden, гл. 4). Напиши \`is_palindrome(text)\`, която:
- **игнорира** главни/малки букви
- **игнорира** интервали и пунктуация (остави само букви и цифри — \`ch.isalnum()\`)

\`is_palindrome('Капак')\` → \`True\`
\`is_palindrome('A man, a plan, a canal: Panama')\` → \`True\``,
        starter: py`def is_palindrome(text):
    return False

print(is_palindrome('Капак'))`,
        solution: py`def is_palindrome(text):
    clean = ''.join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]

print(is_palindrome('Капак'))`,
        hints: ['Първо изчисти низа: остави само символите, за които ch.isalnum() е True.', 'Сравни изчистения низ с обърнатия му вариант [::-1].'],
        tests: [
          { name: 'Капак', code: py`assert is_palindrome('Капак') is True` },
          { name: 'Panama', code: py`assert is_palindrome('A man, a plan, a canal: Panama') is True` },
          { name: 'не е палиндром', code: py`assert is_palindrome('Python') is False` },
          { name: 'празен низ', code: py`assert is_palindrome('') is True, 'празният низ е палиндром'` }
        ]
      }
    },
    {
      id: 'collections',
      title: 'Списъци и речници',
      emoji: '📦',
      xp: 80,
      source: 'McGrath, гл. 3; Inden, гл. 5 „Lists, Sets, Dictionaries“',
      theory: `
| Тип | Запис | Особеност |
|---|---|---|
| **list** | \`[1, 2, 3]\` | подреден, променлив |
| **tuple** | \`(1, 2, 3)\` | подреден, **непроменлив** |
| **set** | \`{1, 2, 3}\` | **уникални** стойности, без индекси |
| **dict** | \`{'име': 'Ана'}\` | двойки **ключ → стойност** |

**Методи на списък:** \`append extend insert remove pop index count sort reverse\`, а \`len(lst)\` дава дължината, \`del lst[1:3]\` трие срез.

**Речници:** \`d['ключ']\`, \`d.get('ключ', 0)\` (без грешка при липса), \`'ключ' in d\`, \`for k, v in d.items()\`, обединяване с \`d1 | d2\`.

**Множества:** \`a & b\` (сечение), \`a | b\` (обединение), \`a - b\` (разлика).

**List comprehension** — кратък запис: \`[x * x for x in range(5) if x % 2 == 0]\` → \`[0, 4, 16]\`
`,
      example: {
        code: py`basket = ['Ябълка', 'Кифла', 'Кола']
basket.append('Дюля')
print(basket, len(basket))
print('Махнах:', basket.pop())

zoo = ('Кенгуру', 'Леопард', 'Лос')
a, b, c = zoo          # разопаковане на кортеж
print(b)

bag = {'червено', 'зелено', 'синьо'}
box = {'червено', 'лилаво'}
print('Общи:', bag & box)

user = {'име': 'Боби', 'език': 'Python'}
user['ниво'] = 3
for key, value in user.items():
    print(key, '=', value)

squares = [x * x for x in range(10) if x % 2 == 0]
print(squares)`
      },
      quiz: [
        { q: 'Коя колекция НЕ позволява повтарящи се стойности?', options: ['list', 'tuple', 'set', 'dict (стойностите)'], answer: 2, explain: 'set пази само уникални елементи.' },
        { q: "Какво прави d.get('x', 0), ако ключ 'x' липсва?", options: ['KeyError', 'Връща None', 'Връща 0', 'Добавя x'], answer: 2, explain: 'get връща стойността по подразбиране, без грешка.' },
        { q: 'Какво дава [x*2 for x in range(3)]?', options: ['[0, 2, 4]', '[2, 4, 6]', '[0, 1, 2]', '[1, 2, 3]'], answer: 0, explain: 'range(3) е 0,1,2 → удвоени: 0,2,4.' }
      ],
      challenge: {
        task: `Напиши \`word_count(text)\`, която връща **речник** колко пъти се среща всяка дума (Inden, „Most Frequent Elements“).
- думите се разделят с \`split()\`
- сравнявай **без** значение на главни/малки букви (преобразувай към малки)

\`word_count('Котка куче котка')\` → \`{'котка': 2, 'куче': 1}\``,
        starter: py`def word_count(text):
    counts = {}
    return counts

print(word_count('Котка куче котка'))`,
        solution: py`def word_count(text):
    counts = {}
    for w in text.lower().split():
        counts[w] = counts.get(w, 0) + 1
    return counts

print(word_count('Котка куче котка'))`,
        hints: ['text.lower().split() дава списък с думите.', 'counts[w] = counts.get(w, 0) + 1'],
        tests: [
          { name: 'основен пример', code: py`r = word_count('Котка куче котка'); assert r == {'котка': 2, 'куче': 1}, f'получих {r}'` },
          { name: 'празен текст', code: py`assert word_count('') == {}` },
          { name: 'главни букви', code: py`assert word_count('A a A b')['a'] == 3` }
        ]
      }
    },
    {
      id: 'functions',
      title: 'Функции и генератори',
      emoji: '⚙️',
      xp: 90,
      source: 'McGrath, гл. 4 „Defining functions“; Inden, гл. 3 „Recursion“',
      theory: `
Функция се създава с \`def име(параметри):\` и връща резултат с \`return\`. Без \`return\` връща \`None\`.

- **Стойности по подразбиране:** \`def echo(user, sys='Linux')\`
- **Именувани аргументи:** \`echo(sys='Mac', user='Ана')\`
- **Обхват:** променливите вътре във функцията са **локални**; \`global\` ги прави глобални (избягвай го)
- **lambda** — анонимна функция с един израз: \`square = lambda x: x ** 2\`

**Генератор** — функция с \`yield\`. Тя „замръзва“ след всяко \`yield\` и продължава от същото място при \`next()\` или в \`for\` цикъл. Идеален за безкрайни поредици.

**Изключения:** \`try: ... except ValueError as e: ... finally: ...\` — обработваш очаквани грешки. \`raise ValueError('съобщение')\` хвърля своя грешка. \`assert условие, 'съобщение'\` е за проверки по време на разработка (на него работят и тестовете тук!).
`,
      example: {
        code: py`def power(x, n=2):
    return x ** n

print(power(5), power(2, n=10))

callbacks = [lambda x: x ** 2, lambda x: x ** 3]
for f in callbacks:
    print('Резултат:', f(3))

def fibonacci():
    a = b = 1
    while True:
        yield a
        a, b = b, a + b

for n in fibonacci():
    if n > 100:
        break
    print(n, end=' ')
print()

day = 32
try:
    if day > 31:
        raise ValueError('невалиден ден')
except ValueError as msg:
    print('Хванах грешка:', msg)
finally:
    print('...но денят е хубав.')`
      },
      quiz: [
        { q: 'Какво връща функция без return?', options: ['0', "''", 'None', 'Грешка'], answer: 2, explain: 'По подразбиране се връща None.' },
        { q: 'Коя ключова дума превръща функция в генератор?', options: ['return', 'yield', 'lambda', 'async'], answer: 1, explain: 'yield „замразява“ състоянието и връща стойност.' },
        { q: 'Кой блок се изпълнява винаги — с или без грешка?', options: ['try', 'except', 'else', 'finally'], answer: 3, explain: 'finally се изпълнява винаги.' }
      ],
      challenge: {
        task: `Две задачи в една:

1. \`fib_list(n)\` — връща списък с първите **n** числа на Фибоначи (1, 1, 2, 3, 5…). Използвай **генератор** с \`yield\`.
2. \`safe_div(a, b)\` — връща \`a / b\`, а при деление на нула — \`None\` (хвани \`ZeroDivisionError\` с try/except).`,
        starter: py`def fib_gen():
    # безкраен генератор: 1, 1, 2, 3, 5, ...
    yield 1

def fib_list(n):
    result = []
    return result

def safe_div(a, b):
    return a / b

print(fib_list(10))
print(safe_div(1, 0))`,
        solution: py`def fib_gen():
    a = b = 1
    while True:
        yield a
        a, b = b, a + b

def fib_list(n):
    result = []
    g = fib_gen()
    for _ in range(n):
        result.append(next(g))
    return result

def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(fib_list(10))
print(safe_div(1, 0))`,
        hints: ['В генератора: a, b = b, a + b в безкраен while True цикъл.', 'next(g) взима следващата стойност от генератора.'],
        tests: [
          { name: 'fib_list(7)', code: py`r = fib_list(7); assert r == [1, 1, 2, 3, 5, 8, 13], f'получих {r}'` },
          { name: 'fib_list(0)', code: py`assert fib_list(0) == []` },
          { name: 'генератор', code: py`import inspect; assert inspect.isgeneratorfunction(fib_gen), 'fib_gen трябва да използва yield'` },
          { name: 'safe_div(6, 3)', code: py`assert safe_div(6, 3) == 2` },
          { name: 'safe_div(1, 0)', code: py`assert safe_div(1, 0) is None` }
        ]
      }
    },
    {
      id: 'oop',
      title: 'БОС: Класове и обекти',
      emoji: '🐉',
      boss: true,
      xp: 150,
      source: 'McGrath, гл. 7 „Programming objects“; Inden, гл. 5 „Your Own Stack“, „Well-Formed Braces“',
      theory: `
**Класът** е шаблон, **обектът (инстанцията)** — конкретно копие. Трите стълба на ООП:

1. **Капсулиране** — данните живеят вътре в обекта (\`self.sound\`).
2. **Наследяване** — \`class Rectangle(Polygon):\` получава всичко от базовия клас.
3. **Полиморфизъм** — различни класове с еднакво именувани методи; Python ползва **„duck typing“**: ако ходи и квака като патица — значи е патица.

- \`__init__(self, ...)\` се извиква автоматично при създаване на обект
- \`self\` е първият параметър на всеки метод — самият обект
- Метод в наследника със същото име **заменя (override)** метода на родителя
- Променлива в тялото на класа е **обща за всички** инстанции (\`Bird.count\`)

**Стекът** (stack) е структура „последен влязъл — пръв излязъл“ (LIFO): \`push\` слага отгоре, \`pop\` взима отгоре. Перфектен за проверка на скоби!
`,
      example: {
        code: py`class Critter:
    count = 0
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
        Critter.count += 1
    def talk(self):
        return f'{self.name} казва: {self.sound}'

class Duck(Critter):
    def __init__(self, name):
        super().__init__(name, 'Квак!')
    def talk(self):          # override
        return super().talk() + ' 🦆'

class Mouse(Critter):
    def __init__(self, name):
        super().__init__(name, 'Скуик!')

for c in [Duck('Доналд'), Mouse('Мики')]:
    print(c.talk())       # полиморфизъм
print('Създадени:', Critter.count)`
      },
      quiz: [
        { q: 'Кой метод се извиква автоматично при създаване на обект?', options: ['__new_object__', '__init__', 'create()', '__main__'], answer: 1, explain: '__init__ инициализира новата инстанция.' },
        { q: 'Какво означава „duck typing“?', options: ['Типовете се проверяват при компилация', 'Важи какво умее обектът, не какъв клас е', 'Само класове Duck', 'Множествено наследяване'], answer: 1, explain: 'Ако обектът има нужните методи — използва се.' },
        { q: 'Стекът работи по принципа…', options: ['FIFO', 'LIFO', 'случаен ред', 'сортиран ред'], answer: 1, explain: 'Last In, First Out — последният влязъл излиза пръв.' }
      ],
      challenge: {
        task: `**Босът изисква два удара:**

1. Клас \`Stack\` с методи \`push(x)\`, \`pop()\` (връща горния елемент), \`peek()\` (вижда го без да маха), \`is_empty()\` и \`size()\`.
2. Функция \`check_braces(text)\`, която с помощта на твоя \`Stack\` проверява дали скобите \`()[]{}\` са правилно затворени (Inden, „Well-Formed Braces“).

\`check_braces('{[()]}')\` → \`True\`, \`check_braces('(]')\` → \`False\`, \`check_braces('((')\` → \`False\``,
        starter: py`class Stack:
    def __init__(self):
        self.items = []
    def push(self, x):
        pass
    def pop(self):
        pass
    def peek(self):
        pass
    def is_empty(self):
        return True
    def size(self):
        return 0

def check_braces(text):
    pairs = {')': '(', ']': '[', '}': '{'}
    s = Stack()
    return False

print(check_braces('{[()]}'))`,
        solution: py`class Stack:
    def __init__(self):
        self.items = []
    def push(self, x):
        self.items.append(x)
    def pop(self):
        return self.items.pop()
    def peek(self):
        return self.items[-1]
    def is_empty(self):
        return len(self.items) == 0
    def size(self):
        return len(self.items)

def check_braces(text):
    pairs = {')': '(', ']': '[', '}': '{'}
    s = Stack()
    for ch in text:
        if ch in '([{':
            s.push(ch)
        elif ch in pairs:
            if s.is_empty() or s.pop() != pairs[ch]:
                return False
    return s.is_empty()

print(check_braces('{[()]}'))`,
        hints: ['Отваряща скоба → push. Затваряща → pop и сравни със съответната отваряща.', 'Накрая стекът трябва да е празен.'],
        tests: [
          { name: 'Stack push/pop', code: py`s = Stack(); s.push(1); s.push(2); assert s.pop() == 2 and s.pop() == 1` },
          { name: 'Stack peek/size', code: py`s = Stack(); s.push('a'); assert s.peek() == 'a' and s.size() == 1 and not s.is_empty()` },
          { name: "'{[()]}'", code: py`assert check_braces('{[()]}') is True` },
          { name: "'(]'", code: py`assert check_braces('(]') is False` },
          { name: "'(('", code: py`assert check_braces('((') is False` },
          { name: "')('", code: py`assert check_braces(')(') is False` }
        ]
      }
    }
  ]
}
