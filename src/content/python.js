// World 1 — Python basics / Основи на Python
// Sources: M. McGrath "Python in easy steps" (3rd ed., 2025); M. Inden "Python Challenges" (2022);
// free: docs.python.org (official tutorial)
import { L, py, md } from './i18n.js'

export default {
  id: 'python',
  title: L('Остров Python', 'Python Island'),
  subtitle: L('Променливи, цикли, функции, файлове, сортиране и обекти', 'Variables, loops, functions, files, sorting and objects'),
  icon: 'terminal',
  emoji: '🐍',
  color: '#4b8bbe',
  unlockStars: 0,
  books: ['M. McGrath — Python in easy steps (2025)', 'M. Inden — Python Challenges (2022)', 'docs.python.org — The Python Tutorial'],
  levels: [
    // ───────────────────────────────────────────── 1
    {
      id: 'hello',
      title: L('Здравей, Python!', 'Hello, Python!'),
      emoji: '👋',
      xp: 50,
      source: L('McGrath, гл. 1 „Getting started“ (Writing your first program, Employing variables, Obtaining user input, Correcting errors)',
        'McGrath, ch. 1 “Getting started” (Writing your first program, Employing variables, Obtaining user input, Correcting errors)'),
      theory: L(md`
Python е език с общо предназначение, създаден от Гуидо ван Росум (първа версия 1991 г.). Името идва от комедийния сериал „Monty Python“, не от змията. Днес се ползва навсякъде: уеб, наука, анализ на данни, изкуствен интелект, автоматизация. Тук работи **Python 3.14** направо в браузъра ти.

### Първата програма
\`print()\` извежда стойности на екрана. Текстът (низ, \`str\`) се огражда с единични \`'...'\` или двойни \`"..."\` кавички — важното е отварящата и затварящата да са еднакви.

~~~
print('Здравей, свят!')
print("Python", 3, True)      # няколко стойности, разделени с интервал
~~~

### Отстъпът има значение
В повечето езици блоковете код се ограждат с \`{ }\`. В Python блокът започва след **двоеточие** и се определя от **отстъпа** — обикновено 4 интервала. Грешен отстъп = \`IndentationError\`.

### Променливи
Променливата е **име, което сочи към стойност**. Създава се при първото присвояване с \`=\`:

~~~
age = 15            # int — цяло число
height = 1.72       # float — дробно число
name = 'Ива'        # str — текст
is_student = True   # bool — True или False
~~~

- Python е **динамично типизиран**: не обявяваш типа, а една променлива може по-късно да сочи към стойност от друг тип. \`type(x)\` показва текущия тип.
- Имената могат да съдържат букви, цифри и \`_\`, но **не започват с цифра** и са чувствителни към главни/малки букви (\`Age\` ≠ \`age\`). Ключови думи като \`if\` или \`class\` не могат да са имена.
- Препоръката (PEP 8) е \`snake_case\`: \`max_score\`, а не \`maxScore\`.
- Множествено присвояване: \`a, b, c = 1, 2, 3\`.

### Вход от потребителя
\`input('Въпрос: ')\` показва въпроса, чака ред текст и го връща **винаги като низ**. За число трябва преобразуване: \`int(input())\`. В PyQuest отговорите се пишат предварително в полето **„Вход“** — по един на ред.

### Настройка на print
- \`sep\` — разделител между стойностите: \`print('A', 'B', sep='-')\` → \`A-B\`
- \`end\` — какво да се отпечата накрая (по подразбиране нов ред \`\n\`)
- f-низ вмъква стойности: \`print(f'{name} е на {age}')\`

### Три вида грешки
1. **Синтактична** (\`SyntaxError\`) — кодът нарушава правилата на езика: липсва кавичка, скоба или двоеточие. Python не започва изпълнението.
2. **По време на изпълнение** (runtime) — кодът е правилен, но нещо се проваля при работа: \`NameError\` (неизвестно име), \`TypeError\`, \`ZeroDivisionError\`…
3. **Семантична (логическа)** — програмата работи без съобщение, но прави не това, което искаш. Най-трудни за откриване — затова пишем тестове.

> 💡 Четете съобщението за грешка отдолу нагоре: последният ред казва *какво* се е случило, а редовете над него — *къде*.

### Научи повече
- [The Python Tutorial — An Informal Introduction](https://docs.python.org/3/tutorial/introduction.html)
- [PEP 8 — ръководство за стил](https://peps.python.org/pep-0008/)
- [Built-in Functions: print, input, type](https://docs.python.org/3/library/functions.html)
`, md`
Python is a general-purpose language created by Guido van Rossum (first released in 1991). The name comes from the comedy show “Monty Python”, not the snake. Today it is used everywhere: the web, science, data analysis, artificial intelligence and automation. Here you are running **Python 3.14** right in your browser.

### Your first program
\`print()\` shows values on screen. Text (a string, \`str\`) is wrapped in single \`'...'\` or double \`"..."\` quotes — just make sure the opening and closing quotes match.

~~~
print('Hello, world!')
print("Python", 3, True)      # several values, separated by spaces
~~~

### Indentation matters
Most languages wrap code blocks in \`{ }\`. In Python a block starts after a **colon** and is defined by **indentation** — usually 4 spaces. Wrong indentation = \`IndentationError\`.

### Variables
A variable is a **name that refers to a value**. It is created the first time you assign to it with \`=\`:

~~~
age = 15            # int — whole number
height = 1.72       # float — decimal number
name = 'Ivy'        # str — text
is_student = True   # bool — True or False
~~~

- Python is **dynamically typed**: you never declare a type, and the same variable can later refer to a value of another type. \`type(x)\` shows the current type.
- Names may contain letters, digits and \`_\` but **cannot start with a digit**, and they are case-sensitive (\`Age\` ≠ \`age\`). Keywords like \`if\` or \`class\` cannot be names.
- The style guide (PEP 8) recommends \`snake_case\`: \`max_score\`, not \`maxScore\`.
- Multiple assignment: \`a, b, c = 1, 2, 3\`.

### Input from the user
\`input('Question: ')\` shows the prompt, waits for a line of text and returns it **always as a string**. For a number you must convert it: \`int(input())\`. In PyQuest you type the answers in advance into the **“Input”** box — one per line.

### Tuning print
- \`sep\` — separator between values: \`print('A', 'B', sep='-')\` → \`A-B\`
- \`end\` — what to print at the end (a newline \`\n\` by default)
- an f-string inserts values: \`print(f'{name} is {age}')\`

### Three kinds of errors
1. **Syntax error** (\`SyntaxError\`) — the code breaks the language rules: a missing quote, bracket or colon. Python won’t even start running it.
2. **Runtime error** — the code is valid but something fails while it runs: \`NameError\` (unknown name), \`TypeError\`, \`ZeroDivisionError\`…
3. **Semantic (logic) error** — the program runs without complaint but does the wrong thing. The hardest to find — which is why we write tests.

> 💡 Read an error message from the bottom up: the last line says *what* happened, the lines above it say *where*.

### Learn more
- [The Python Tutorial — An Informal Introduction](https://docs.python.org/3/tutorial/introduction.html)
- [PEP 8 — Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [Built-in Functions: print, input, type](https://docs.python.org/3/library/functions.html)
`),
      example: {
        code: L(py`# Първата ти програма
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
print('Python', 'е', 'забавен', sep=' * ', end='!\n')
print(f'{user} има {len(user)} букви в името')`, py`# Your first program
greeting = 'Hello, world!'
print(greeting)

var = 8          # whole number
print(var, type(var))
var = 3.142      # decimal number
print(var, type(var))
var = True       # boolean value
print(var, type(var))

user = input('What is your name? ')
print('Welcome,', user)
print('Python', 'is', 'fun', sep=' * ', end='!\n')
print(f'{user} has {len(user)} letters in their name')`),
        stdin: L('Мария', 'Maria')
      },
      quiz: [
        { q: L('Какво определя блоковете код в Python?', 'What defines code blocks in Python?'), options: [L('Фигурни скоби { }', 'Curly braces { }'), L('Отстъпът (интервалите)', 'Indentation (spaces)'), L('Думите begin/end', 'The words begin/end'), L('Точка и запетая', 'Semicolons')], answer: 1, explain: L('Python групира команди с еднакъв отстъп след двоеточие.', 'Python groups statements by equal indentation after a colon.') },
        { q: L('Какъв тип връща input(), ако въведеш 42?', 'What type does input() return if you type 42?'), options: ['int', 'float', 'str', 'bool'], answer: 2, explain: L('input() винаги връща низ (str). За число използвай int(...) или float(...).', 'input() always returns a string (str). Use int(...) or float(...) for a number.') },
        { q: L('print(titel) при променлива title — каква грешка?', 'print(titel) when the variable is title — which error?'), options: ['SyntaxError', L('NameError по време на изпълнение', 'NameError at runtime'), L('Семантична грешка', 'Semantic error'), L('Няма грешка', 'No error')], answer: 1, explain: L('Името titel не съществува → NameError, грешка по време на изпълнение.', 'The name titel does not exist → NameError, a runtime error.') },
        { q: L('Кое име на променлива е НЕвалидно?', 'Which variable name is INVALID?'), options: ['max_score', '_tmp', '2nd_place', 'Score2'], answer: 2, explain: L('Имената не могат да започват с цифра.', 'Names cannot start with a digit.') }
      ],
      challenge: {
        task: L(md`Напиши функция \`greet(name)\`, която **връща** (с \`return\`, не \`print\`) текста \`Здравей, <име>!\`.

Пример: \`greet('Ана')\` → \`'Здравей, Ана!'\``, md`Write a function \`greet(name)\` that **returns** (with \`return\`, not \`print\`) the text \`Hello, <name>!\`.

Example: \`greet('Ana')\` → \`'Hello, Ana!'\``),
        starter: L(py`def greet(name):
    # върни поздрав с името
    pass

print(greet('Ана'))`, py`def greet(name):
    # return a greeting with the name
    pass

print(greet('Ana'))`),
        solution: L(py`def greet(name):
    return 'Здравей, ' + name + '!'

print(greet('Ана'))`, py`def greet(name):
    return 'Hello, ' + name + '!'

print(greet('Ana'))`),
        hints: [L('Свържи низове с оператора +.', 'Join strings with the + operator.'), L("Може и с f-низ: f'Здравей, {name}!'", "Or use an f-string: f'Hello, {name}!'")],
        tests: [
          { name: L("greet('Ана')", "greet('Ana')"), code: L(py`r = greet('Ана'); assert r == 'Здравей, Ана!', f'Очаквах "Здравей, Ана!", получих {r!r}'`, py`r = greet('Ana'); assert r == 'Hello, Ana!', f'Expected "Hello, Ana!", got {r!r}'`) },
          { name: "greet('Python')", code: L(py`assert greet('Python') == 'Здравей, Python!'`, py`assert greet('Python') == 'Hello, Python!'`) },
          { name: L('връща низ', 'returns a string'), code: L(py`assert isinstance(greet('X'), str), 'Функцията трябва да връща (return) низ'`, py`assert isinstance(greet('X'), str), 'The function must return a string'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 2
    {
      id: 'operators',
      title: L('Оператори и типове', 'Operators and types'),
      emoji: '➗',
      xp: 60,
      source: L('McGrath, гл. 2 „Performing operations“ (Doing arithmetic … Casting data types)', 'McGrath, ch. 2 “Performing operations” (Doing arithmetic … Casting data types)'),
      theory: L(md`
### Аритметика
| Оператор | Значение | Пример | Резултат |
|---|---|---|---|
| \`+ - *\` | събиране, изваждане, умножение | \`7 * 2\` | \`14\` |
| \`/\` | деление — **винаги** float | \`7 / 2\` | \`3.5\` |
| \`//\` | целочислено деление (закръгля **надолу**) | \`7 // 2\` | \`3\` |
| \`%\` | остатък (модул) | \`7 % 2\` | \`1\` |
| \`**\` | степен | \`2 ** 10\` | \`1024\` |

\`//\` закръгля към минус безкрайност: \`-7 // 2\` е \`-4\`, а не \`-3\`. Остатъкът има знака на делителя: \`-7 % 2\` е \`1\`. Числото \`n\` е четно точно когато \`n % 2 == 0\`.

Python работи с **произволно големи цели числа**: \`2 ** 100\` се смята точно. Дробните (\`float\`) обаче са приближения в двоична система — \`0.1 + 0.2\` дава \`0.30000000000000004\`. За пари използвай модула \`decimal\`, а за сравнение — \`math.isclose\`.

### Присвояване и сравнение
- \`a += 5\` е кратко за \`a = a + 5\`; има и \`-=  *=  /=  //=  %=  **=\`.
- Сравненията \`==  !=  >  <  >=  <=\` връщат \`True\` или \`False\`. Python позволява **вериги**: \`0 < x < 10\`.
- Не бъркай \`=\` (присвояване) с \`==\` (сравнение)!

### Логика
\`and\`, \`or\`, \`not\`. Те „съкращават“: при \`a and b\`, ако \`a\` е лъжа, \`b\` изобщо не се изчислява. Празни стойности (\`0\`, \`''\`, \`[]\`, \`None\`) се смятат за **лъжа** в условие.

**Условен израз** (тернарен оператор): \`'четно' if n % 2 == 0 else 'нечетно'\`.

### Приоритет
От най-висок към най-нисък: \`**\` → унарен \`-\` → \`* / // %\` → \`+ -\` → сравнения → \`not\` → \`and\` → \`or\`. Затова \`3 * 8 + 4\` е 28, а \`2 + 3 * 4 ** 2\` е 50. Когато се съмняваш — **слагай скоби**: те правят кода и по-четим.

### Преобразуване на типове (casting)
\`int('8')\` → 8, \`float('3.5')\` → 3.5, \`str(42)\` → '42', \`int(3.9)\` → 3 (отрязва, не закръгля), \`round(3.9)\` → 4. Затова \`'8' + '4'\` е \`'84'\`, а \`int('8') + int('4')\` е 12. \`int('абв')\` хвърля \`ValueError\`.

### Битови операции
Целите числа се пазят в двоичен вид и можеш да работиш с отделните битове: \`&\` (И), \`|\` (ИЛИ), \`^\` (изключващо ИЛИ), \`~\` (обръщане), \`<<\` и \`>>\` (изместване). Ще ги видиш отново в света на математиката.

### Научи повече
- [Numbers в официалния урок](https://docs.python.org/3/tutorial/introduction.html#numbers)
- [Приоритет на операторите](https://docs.python.org/3/reference/expressions.html#operator-precedence)
- [Floating-Point Arithmetic: Issues and Limitations](https://docs.python.org/3/tutorial/floatingpoint.html)
`, md`
### Arithmetic
| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`+ - *\` | add, subtract, multiply | \`7 * 2\` | \`14\` |
| \`/\` | division — **always** a float | \`7 / 2\` | \`3.5\` |
| \`//\` | floor division (rounds **down**) | \`7 // 2\` | \`3\` |
| \`%\` | remainder (modulo) | \`7 % 2\` | \`1\` |
| \`**\` | power | \`2 ** 10\` | \`1024\` |

\`//\` rounds towards minus infinity: \`-7 // 2\` is \`-4\`, not \`-3\`. The remainder takes the sign of the divisor: \`-7 % 2\` is \`1\`. A number \`n\` is even exactly when \`n % 2 == 0\`.

Python has **arbitrarily large integers**: \`2 ** 100\` is computed exactly. Floats, however, are binary approximations — \`0.1 + 0.2\` gives \`0.30000000000000004\`. Use the \`decimal\` module for money and \`math.isclose\` for comparisons.

### Assignment and comparison
- \`a += 5\` is short for \`a = a + 5\`; there are also \`-=  *=  /=  //=  %=  **=\`.
- Comparisons \`==  !=  >  <  >=  <=\` return \`True\` or \`False\`. Python allows **chains**: \`0 < x < 10\`.
- Don’t confuse \`=\` (assignment) with \`==\` (comparison)!

### Logic
\`and\`, \`or\`, \`not\`. They “short-circuit”: in \`a and b\`, if \`a\` is false, \`b\` is never evaluated. Empty values (\`0\`, \`''\`, \`[]\`, \`None\`) count as **false** in a condition.

**Conditional expression** (ternary): \`'even' if n % 2 == 0 else 'odd'\`.

### Precedence
Highest to lowest: \`**\` → unary \`-\` → \`* / // %\` → \`+ -\` → comparisons → \`not\` → \`and\` → \`or\`. So \`3 * 8 + 4\` is 28 and \`2 + 3 * 4 ** 2\` is 50. When in doubt, **add parentheses** — they make code easier to read too.

### Type conversion (casting)
\`int('8')\` → 8, \`float('3.5')\` → 3.5, \`str(42)\` → '42', \`int(3.9)\` → 3 (truncates, does not round), \`round(3.9)\` → 4. That is why \`'8' + '4'\` is \`'84'\` while \`int('8') + int('4')\` is 12. \`int('abc')\` raises \`ValueError\`.

### Bitwise operations
Integers are stored in binary and you can work with individual bits: \`&\` (AND), \`|\` (OR), \`^\` (exclusive OR), \`~\` (invert), \`<<\` and \`>>\` (shift). You will meet them again in the maths world.

### Learn more
- [Numbers in the official tutorial](https://docs.python.org/3/tutorial/introduction.html#numbers)
- [Operator precedence](https://docs.python.org/3/reference/expressions.html#operator-precedence)
- [Floating-Point Arithmetic: Issues and Limitations](https://docs.python.org/3/tutorial/floatingpoint.html)
`),
      example: {
        code: L(py`a, b = 17, 5
print('Деление:', a / b)
print('Целочислено:', a // b)
print('Остатък:', a % b)
print('Степен:', a ** 2)
print('Огромно цяло число:', 2 ** 100)
print('Отрицателно //:', -7 // 2, '  отрицателно %:', -7 % 2)

print('Приоритет:', 3 * 8 + 4, 'срещу', 3 * (8 + 4))
print('Текст + текст:', '8' + '4')
print('Число + число:', int('8') + int('4'))
print('0.1 + 0.2 =', 0.1 + 0.2)

n = 7
print(n, 'е', 'четно' if n % 2 == 0 else 'нечетно')
print('Верига от сравнения:', 0 < n < 10)

# размяна на стойности без трета променлива (с XOR)
x, y = 10, 5
x = x ^ y; y = x ^ y; x = x ^ y
print('x =', x, 'y =', y)`, py`a, b = 17, 5
print('Division:', a / b)
print('Floor division:', a // b)
print('Remainder:', a % b)
print('Power:', a ** 2)
print('Huge integer:', 2 ** 100)
print('Negative //:', -7 // 2, '  negative %:', -7 % 2)

print('Precedence:', 3 * 8 + 4, 'versus', 3 * (8 + 4))
print('Text + text:', '8' + '4')
print('Number + number:', int('8') + int('4'))
print('0.1 + 0.2 =', 0.1 + 0.2)

n = 7
print(n, 'is', 'even' if n % 2 == 0 else 'odd')
print('Chained comparison:', 0 < n < 10)

# swap two values without a third variable (using XOR)
x, y = 10, 5
x = x ^ y; y = x ^ y; x = x ^ y
print('x =', x, 'y =', y)`)
      },
      quiz: [
        { q: L('Колко е 17 // 5 ?', 'What is 17 // 5 ?'), options: ['3.4', '3', '2', '4'], answer: 1, explain: L('// дели и закръгля надолу: 17/5 = 3.4 → 3.', '// divides and rounds down: 17/5 = 3.4 → 3.') },
        { q: L('Колко е 17 % 5 ?', 'What is 17 % 5 ?'), options: ['3', '2', '0.4', '12'], answer: 1, explain: L('17 = 3·5 + 2, остатъкът е 2.', '17 = 3·5 + 2, so the remainder is 2.') },
        { q: L("Какво дава '8' + '4' ?", "What does '8' + '4' give?"), options: ['12', "'84'", 'TypeError', "'12'"], answer: 1, explain: L('Сборът на два низа ги слепва (конкатенация).', 'Adding two strings joins them (concatenation).') },
        { q: L('Колко е 2 + 3 * 4 ** 2 ?', 'What is 2 + 3 * 4 ** 2 ?'), options: ['400', '50', '98', '200'], answer: 1, explain: L('Първо ** (16), после * (48), накрая + → 50.', 'First ** (16), then * (48), finally + → 50.') },
        { q: L('Колко е -7 // 2 ?', 'What is -7 // 2 ?'), options: ['-3', '-4', '-3.5', '3'], answer: 1, explain: L('// закръгля към минус безкрайност: -3.5 → -4.', '// rounds towards minus infinity: -3.5 → -4.') }
      ],
      challenge: {
        task: L(md`Напиши функция \`to_hms(seconds)\`, която превръща секунди в кортеж \`(часове, минути, секунди)\`.

Пример: \`to_hms(3725)\` → \`(1, 2, 5)\`

💡 Ползвай \`//\` и \`%\`.`, md`Write a function \`to_hms(seconds)\` that converts seconds into a tuple \`(hours, minutes, seconds)\`.

Example: \`to_hms(3725)\` → \`(1, 2, 5)\`

💡 Use \`//\` and \`%\`.`),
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
        hints: [L('Часовете са seconds // 3600.', 'Hours are seconds // 3600.'), L('Остатъкът след часовете е seconds % 3600; раздели го (с //) на 60 за минутите.', 'What is left after the hours is seconds % 3600; floor-divide it by 60 for the minutes.')],
        tests: [
          { name: 'to_hms(3725)', code: L(py`r = to_hms(3725); assert r == (1, 2, 5), f'получих {r}'`, py`r = to_hms(3725); assert r == (1, 2, 5), f'got {r}'`) },
          { name: 'to_hms(59)', code: py`assert to_hms(59) == (0, 0, 59)` },
          { name: 'to_hms(86399)', code: py`assert to_hms(86399) == (23, 59, 59)` },
          { name: 'to_hms(0)', code: py`assert to_hms(0) == (0, 0, 0)` }
        ]
      }
    },
    // ───────────────────────────────────────────── 3
    {
      id: 'flow',
      title: L('Решения и цикли', 'Decisions and loops'),
      emoji: '🔁',
      xp: 70,
      source: L('McGrath, гл. 3 „Making statements“ (Branching with if, Looping while true, Looping over items, Breaking out of loops)', 'McGrath, ch. 3 “Making statements” (Branching with if, Looping while true, Looping over items, Breaking out of loops)'),
      theory: L(md`
Програмата рядко върви права линия. Тя **решава** (разклонения) и **повтаря** (цикли).

### if / elif / else
~~~
if temp > 30:
    print('Горещо')
elif temp > 15:          # проверява се само ако горното е False
    print('Приятно')
else:
    print('Студено')
~~~
Проверките вървят отгоре надолу и се изпълнява **само първият** верен клон. Може да има колкото искаш \`elif\` и най-много един \`else\`.

### match / case (Python 3.10+)
Сравнява една стойност с няколко **шаблона** — по-чисто от дълга верига \`elif\`:
~~~
match command:
    case 'go' | 'start':
        print('Тръгваме')
    case 'stop':
        print('Стоп')
    case _:              # всичко останало
        print('Непозната команда')
~~~

### while — повтаряй, докато условието е вярно
~~~
n = 3
while n > 0:
    print(n)
    n -= 1               # без тази промяна цикълът е безкраен!
~~~
Използвай \`while\`, когато **не знаеш предварително** колко повторения ще има (напр. „докато потребителят не познае“).

### for — обходи всеки елемент
\`for\` минава през всеки елемент на **итерируем** обект: списък, низ, речник, \`range\`…
- \`range(5)\` → 0, 1, 2, 3, 4 (5 не влиза!)
- \`range(1, 5)\` → 1, 2, 3, 4 · \`range(10, 0, -2)\` → 10, 8, 6, 4, 2
- \`enumerate(lst)\` дава двойки (индекс, стойност): \`for i, x in enumerate(lst)\`
- \`zip(a, b)\` върви по два списъка едновременно

### Контрол на цикъла
- \`break\` — излиза от **целия** цикъл веднага
- \`continue\` — прескача **до следващата** итерация
- \`pass\` — не прави нищо; заместител, където синтаксисът изисква команда
- \`for … else\` — блокът \`else\` се изпълнява, ако цикълът е завършил **без** \`break\` (удобно при търсене)

### Вложени цикли
Цикъл в цикъл обхожда всички комбинации — например редове и колони на таблица. \`break\` във вътрешния цикъл излиза само от него.

### Чести грешки
- Забравено двоеточие след \`if\`, \`for\`, \`while\` → \`SyntaxError\`.
- „Off-by-one“: \`range(1, n)\` **не** включва \`n\`.
- Промяна на списък, докато го обхождаш с \`for\` — води до пропуснати елементи. Обхождай копие: \`for x in lst[:]\`.

### Научи повече
- [More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html)
- [PEP 636 — урок за match](https://peps.python.org/pep-0636/)
`, md`
A program rarely runs in a straight line. It **decides** (branches) and **repeats** (loops).

### if / elif / else
~~~
if temp > 30:
    print('Hot')
elif temp > 15:          # only checked if the line above is False
    print('Pleasant')
else:
    print('Cold')
~~~
Conditions are checked top to bottom and **only the first** true branch runs. You may have any number of \`elif\` and at most one \`else\`.

### match / case (Python 3.10+)
Compares one value against several **patterns** — cleaner than a long \`elif\` chain:
~~~
match command:
    case 'go' | 'start':
        print('Off we go')
    case 'stop':
        print('Stop')
    case _:              # anything else
        print('Unknown command')
~~~

### while — repeat as long as the condition is true
~~~
n = 3
while n > 0:
    print(n)
    n -= 1               # without this change the loop never ends!
~~~
Use \`while\` when you **don’t know in advance** how many repetitions there will be (e.g. “until the user guesses right”).

### for — visit every item
\`for\` walks through each item of an **iterable**: a list, a string, a dict, a \`range\`…
- \`range(5)\` → 0, 1, 2, 3, 4 (5 is not included!)
- \`range(1, 5)\` → 1, 2, 3, 4 · \`range(10, 0, -2)\` → 10, 8, 6, 4, 2
- \`enumerate(lst)\` gives (index, value) pairs: \`for i, x in enumerate(lst)\`
- \`zip(a, b)\` walks two lists side by side

### Loop control
- \`break\` — leave the **whole** loop at once
- \`continue\` — skip **to the next** iteration
- \`pass\` — does nothing; a placeholder where syntax requires a statement
- \`for … else\` — the \`else\` block runs if the loop finished **without** \`break\` (handy for searching)

### Nested loops
A loop inside a loop visits every combination — for example the rows and columns of a table. A \`break\` in the inner loop only leaves the inner loop.

### Common mistakes
- A missing colon after \`if\`, \`for\`, \`while\` → \`SyntaxError\`.
- “Off-by-one”: \`range(1, n)\` does **not** include \`n\`.
- Changing a list while looping over it with \`for\` skips items. Loop over a copy: \`for x in lst[:]\`.

### Learn more
- [More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html)
- [PEP 636 — Structural Pattern Matching tutorial](https://peps.python.org/pep-0636/)
`),
      example: {
        code: L(py`num = 7
if num > 5:
    print('Повече от 5')
elif num < 5:
    print('По-малко от 5')
else:
    print('Точно 5')

cmd = 'go'
match cmd.upper():
    case 'GO' | 'START':
        print('Тръгваме...')
    case 'STOP':
        print('Стоп!')
    case _:
        print('Не разбрах')

# Fibonacci с while
a, b = 0, 1
while a < 100:
    print(a, end=' ')
    a, b = b, a + b
print()

for i, letter in enumerate('ABC'):
    print(i, letter)

# търсене с for … else
for n in [3, 9, 15]:
    if n % 2 == 0:
        print('Намерих четно:', n)
        break
else:
    print('Няма четни числа')`, py`num = 7
if num > 5:
    print('More than 5')
elif num < 5:
    print('Less than 5')
else:
    print('Exactly 5')

cmd = 'go'
match cmd.upper():
    case 'GO' | 'START':
        print('Off we go...')
    case 'STOP':
        print('Stop!')
    case _:
        print('Did not understand')

# Fibonacci with while
a, b = 0, 1
while a < 100:
    print(a, end=' ')
    a, b = b, a + b
print()

for i, letter in enumerate('ABC'):
    print(i, letter)

# searching with for … else
for n in [3, 9, 15]:
    if n % 2 == 0:
        print('Found an even number:', n)
        break
else:
    print('No even numbers')`)
      },
      quiz: [
        { q: L('Какво генерира range(1, 10, 3)?', 'What does range(1, 10, 3) produce?'), options: ['1, 4, 7', '1, 4, 7, 10', '3, 6, 9', '1, 3, 10'], answer: 0, explain: L('Започва от 1, стъпка 3, спира ПРЕДИ 10.', 'Starts at 1, step 3, stops BEFORE 10.') },
        { q: L('Каква е разликата между break и continue?', 'What is the difference between break and continue?'), options: [L('Няма разлика', 'No difference'), L('break спира целия цикъл, continue — само текущата итерация', 'break ends the whole loop, continue only the current iteration'), L('continue спира целия цикъл', 'continue ends the whole loop'), L('break работи само в while', 'break only works in while')], answer: 1, explain: L('break излиза от цикъла; continue прескача към следващата итерация.', 'break leaves the loop; continue jumps to the next iteration.') },
        { q: L('Кой оператор започва алтернативно условие в if?', 'Which keyword starts an alternative condition in an if?'), options: ['else if', 'elseif', 'elif', 'case'], answer: 2, explain: L('В Python е elif.', 'In Python it is elif.') },
        { q: L('Кога се изпълнява else след for цикъл?', 'When does the else after a for loop run?'), options: [L('Винаги', 'Always'), L('Ако цикълът е завършил без break', 'If the loop finished without break'), L('Само при грешка', 'Only on an error'), L('Никога — синтактична грешка е', 'Never — it is a syntax error')], answer: 1, explain: L('for … else е удобен при търсене: else значи „не намерих“.', 'for … else is handy for searching: else means “not found”.') }
      ],
      challenge: {
        task: L(md`Класическото **FizzBuzz**: напиши \`fizzbuzz(n)\`, която връща **списък** от 1 до n, където:
- числата, делими на 3, са заменени с \`'Fizz'\`
- делими на 5 — с \`'Buzz'\`
- делими и на двете — с \`'FizzBuzz'\`
- останалите си остават числа (int)

\`fizzbuzz(5)\` → \`[1, 2, 'Fizz', 4, 'Buzz']\``, md`The classic **FizzBuzz**: write \`fizzbuzz(n)\` that returns a **list** from 1 to n where:
- numbers divisible by 3 are replaced with \`'Fizz'\`
- divisible by 5 — with \`'Buzz'\`
- divisible by both — with \`'FizzBuzz'\`
- all others stay numbers (int)

\`fizzbuzz(5)\` → \`[1, 2, 'Fizz', 4, 'Buzz']\``),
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
        hints: [L('Провери първо делимост на 15 (т.е. на 3 и на 5) — редът на проверките е важен.', 'Check divisibility by 15 (i.e. by 3 and 5) first — the order of checks matters.'), L('Използвай i % 3 == 0.', 'Use i % 3 == 0.')],
        tests: [
          { name: 'fizzbuzz(5)', code: L(py`r = fizzbuzz(5); assert r == [1, 2, 'Fizz', 4, 'Buzz'], f'получих {r}'`, py`r = fizzbuzz(5); assert r == [1, 2, 'Fizz', 4, 'Buzz'], f'got {r}'`) },
          { name: L('елемент 15', 'item 15'), code: L(py`assert fizzbuzz(15)[-1] == 'FizzBuzz', 'на 15-та позиция трябва да е FizzBuzz'`, py`assert fizzbuzz(15)[-1] == 'FizzBuzz', 'position 15 must be FizzBuzz'`) },
          { name: L('дължина', 'length'), code: py`assert len(fizzbuzz(30)) == 30` }
        ]
      }
    },
    // ───────────────────────────────────────────── 4
    {
      id: 'strings',
      title: L('Магия с низове', 'String magic'),
      emoji: '🔤',
      xp: 70,
      source: L('McGrath, гл. 6 „Managing strings“; Inden, гл. 4 „Strings“ (упр. 4 Palindrome)', 'McGrath, ch. 6 “Managing strings”; Inden, ch. 4 “Strings” (Exercise 4 Palindrome)'),
      theory: L(md`
Низът (\`str\`) е **непроменлива последователност от Unicode символи**. Python 3 работи с Unicode навсякъде, затова кирилица, емоджи и китайски йероглифи са нормални символи.

### Индекси и срезове
~~~
s = 'Python'
s[0]      # 'P'   — индексите започват от 0
s[-1]     # 'n'   — отрицателните броят отзад
s[1:4]    # 'yth' — от 1 до 4, без 4
s[:2]     # 'Py'  — от началото
s[::2]    # 'Pto' — всеки втори
s[::-1]   # 'nohtyP' — обърнат
~~~
Формулата за среза е \`s[начало:край:стъпка]\`; краят никога не се включва. Индекс извън низа дава \`IndexError\`, но срезът е „прощаващ“ — \`s[2:100]\` просто връща каквото има.

### Непроменливост
\`s[0] = 'J'\` дава \`TypeError\`. Методите **не променят** низа, а **връщат нов**: \`s = s.upper()\`.

### Полезни методи
| Метод | Какво прави |
|---|---|
| \`upper() lower() title() capitalize()\` | главни/малки букви |
| \`strip() lstrip() rstrip()\` | маха интервали в краищата |
| \`split(sep)\` / \`sep.join(lst)\` | реже на списък / слепва списък |
| \`replace(old, new)\` | замяна |
| \`find(x)\` / \`count(x)\` | позиция (или -1) / брой срещания |
| \`startswith() endswith()\` | проверка на начало/край |
| \`isdigit() isalpha() isalnum()\` | само цифри / букви / букви и цифри |

\`'Py' in 'Python'\` → \`True\`. \`len(s)\` дава дължината. \`ord('A')\` → 65 и \`chr(65)\` → \`'A'\` превръщат символ в код и обратно.

### Форматиране
- **f-низове** (препоръчително): \`f'{name} има {score:.1f} точки'\`. След \`:\` идва формат — \`.2f\` (2 знака след запетаята), \`>8\` (подравняване вдясно в 8 позиции), \`,\` (разделител на хиляди), \`%\` (процент).
- \`'{} и {}'.format('a', 'b')\` — по-стар, но още срещан начин.

### Специални символи
\`\n\` — нов ред, \`\t\` — табулация, \`\\\` — обратна наклонена черта. **Суров низ** \`r'C:\new'\` не тълкува \`\\\`. Тройни кавички \`'''...'''\` позволяват текст на няколко реда.

### Пример за алгоритъм: палиндром
Палиндромът се чете еднакво от двете страни („капак“). Inden го решава с два индекса — от началото и от края — които се движат един към друг. Питонският начин е по-кратък: изчисти низа и го сравни с обърнатия \`[::-1]\`.

### Научи повече
- [Text Sequence Type — str](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- [Format Specification Mini-Language](https://docs.python.org/3/library/string.html#format-specification-mini-language)
`, md`
A string (\`str\`) is an **immutable sequence of Unicode characters**. Python 3 uses Unicode everywhere, so Cyrillic, emoji and Chinese characters are ordinary characters.

### Indexing and slicing
~~~
s = 'Python'
s[0]      # 'P'   — indexes start at 0
s[-1]     # 'n'   — negative ones count from the end
s[1:4]    # 'yth' — from 1 up to, not including, 4
s[:2]     # 'Py'  — from the start
s[::2]    # 'Pto' — every second one
s[::-1]   # 'nohtyP' — reversed
~~~
The slice formula is \`s[start:stop:step]\`; the stop is never included. An index outside the string raises \`IndexError\`, but slices are forgiving — \`s[2:100]\` just returns what is there.

### Immutability
\`s[0] = 'J'\` raises \`TypeError\`. Methods **don’t change** the string, they **return a new one**: \`s = s.upper()\`.

### Useful methods
| Method | What it does |
|---|---|
| \`upper() lower() title() capitalize()\` | change case |
| \`strip() lstrip() rstrip()\` | remove surrounding whitespace |
| \`split(sep)\` / \`sep.join(lst)\` | cut into a list / glue a list |
| \`replace(old, new)\` | replace |
| \`find(x)\` / \`count(x)\` | position (or -1) / number of occurrences |
| \`startswith() endswith()\` | check start/end |
| \`isdigit() isalpha() isalnum()\` | digits only / letters / letters and digits |

\`'Py' in 'Python'\` → \`True\`. \`len(s)\` gives the length. \`ord('A')\` → 65 and \`chr(65)\` → \`'A'\` convert between a character and its code.

### Formatting
- **f-strings** (recommended): \`f'{name} has {score:.1f} points'\`. After \`:\` comes a format — \`.2f\` (2 decimals), \`>8\` (right-align in 8 places), \`,\` (thousands separator), \`%\` (percentage).
- \`'{} and {}'.format('a', 'b')\` — older but still common.

### Special characters
\`\n\` — newline, \`\t\` — tab, \`\\\` — backslash. A **raw string** \`r'C:\new'\` does not interpret \`\\\`. Triple quotes \`'''...'''\` allow text over several lines.

### An algorithm example: palindromes
A palindrome reads the same both ways (“level”). Inden solves it with two indexes — one from the start, one from the end — moving towards each other. The Pythonic way is shorter: clean the string and compare it with its reverse \`[::-1]\`.

### Learn more
- [Text Sequence Type — str](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- [Format Specification Mini-Language](https://docs.python.org/3/library/string.html#format-specification-mini-language)
`),
      example: {
        code: L(py`s = 'python в лесни стъпки'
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
print(f'|{name:>8}|{name:<8}|{1234567:,}|{0.256:.0%}|')
print('{1} и {0}'.format('бургер', 'картофки'))

for ch in 'Ура':
    print(ch, ord(ch))`, py`s = 'python in easy steps'
print(s.title())
print(s.upper())
print(s[0], s[-1], s[0:6])
print('reversed:', s[::-1])
print(s.replace('easy', 'fun'))
words = s.split()
print(words, len(words))
print('-'.join(words))

name, score = 'Ivy', 97.456
print(f'{name} has {score:.1f} points')
print(f'|{name:>8}|{name:<8}|{1234567:,}|{0.256:.0%}|')
print('{1} and {0}'.format('burger', 'fries'))

for ch in 'Yay':
    print(ch, ord(ch))`)
      },
      quiz: [
        { q: L("Какво връща 'Python'[1:4]?", "What does 'Python'[1:4] return?"), options: ["'Pyt'", "'yth'", "'ytho'", "'ython'"], answer: 1, explain: L('Индекси 1, 2, 3 → y, t, h.', 'Indexes 1, 2, 3 → y, t, h.') },
        { q: L('Как се обръща низ s?', 'How do you reverse a string s?'), options: ['s.reverse()', 's[::-1]', 'reverse(s)', 's[-1:]'], answer: 1, explain: L('Срез със стъпка -1 обхожда отзад напред. Низовете нямат метод reverse().', 'A slice with step -1 walks backwards. Strings have no reverse() method.') },
        { q: L("Какво дава ' a b '.strip()?", "What does ' a b '.strip() give?"), options: ["'ab'", "'a b'", "' a b'", "'a b '"], answer: 1, explain: L('strip() маха интервалите само в началото и края.', 'strip() removes whitespace only at the start and end.') },
        { q: L("Какво става при s = 'abc'; s[0] = 'X'?", "What happens with s = 'abc'; s[0] = 'X'?"), options: [L("s става 'Xbc'", "s becomes 'Xbc'"), 'TypeError', 'IndexError', L('Нищо', 'Nothing')], answer: 1, explain: L('Низовете са непроменливи — създай нов низ.', 'Strings are immutable — build a new string instead.') }
      ],
      challenge: {
        task: L(md`Палиндромът се чете еднакво от двете страни (по Inden, гл. 4). Напиши \`is_palindrome(text)\`, която:
- **игнорира** главни/малки букви
- **игнорира** интервали и пунктуация (остави само букви и цифри — \`ch.isalnum()\`)

\`is_palindrome('Капак')\` → \`True\`
\`is_palindrome('A man, a plan, a canal: Panama')\` → \`True\``, md`A palindrome reads the same both ways (after Inden, ch. 4). Write \`is_palindrome(text)\` that:
- **ignores** upper/lower case
- **ignores** spaces and punctuation (keep only letters and digits — \`ch.isalnum()\`)

\`is_palindrome('Level')\` → \`True\`
\`is_palindrome('A man, a plan, a canal: Panama')\` → \`True\``),
        starter: L(py`def is_palindrome(text):
    return False

print(is_palindrome('Капак'))`, py`def is_palindrome(text):
    return False

print(is_palindrome('Level'))`),
        solution: L(py`def is_palindrome(text):
    clean = ''.join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]

print(is_palindrome('Капак'))`, py`def is_palindrome(text):
    clean = ''.join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]

print(is_palindrome('Level'))`),
        hints: [L('Първо изчисти низа: остави само символите, за които ch.isalnum() е True, и ги направи малки.', 'First clean the string: keep only characters for which ch.isalnum() is True, lower-cased.'), L('Сравни изчистения низ с обърнатия му вариант [::-1].', 'Compare the clean string with its reverse [::-1].')],
        tests: [
          { name: L('Капак', 'Level'), code: L(py`assert is_palindrome('Капак') is True`, py`assert is_palindrome('Level') is True`) },
          { name: 'Panama', code: py`assert is_palindrome('A man, a plan, a canal: Panama') is True` },
          { name: L('не е палиндром', 'not a palindrome'), code: py`assert is_palindrome('Python') is False` },
          { name: L('празен низ', 'empty string'), code: L(py`assert is_palindrome('') is True, 'празният низ е палиндром'`, py`assert is_palindrome('') is True, 'the empty string is a palindrome'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 5
    {
      id: 'collections',
      title: L('Списъци и речници', 'Lists and dictionaries'),
      emoji: '📦',
      xp: 80,
      source: L('McGrath, гл. 3 (Writing lists … Associating list elements); Inden, гл. 5 „Basic Data Structures“ (упр. 10 Most Frequent Elements)', 'McGrath, ch. 3 (Writing lists … Associating list elements); Inden, ch. 5 “Basic Data Structures” (Exercise 10 Most Frequent Elements)'),
      theory: L(md`
Python има четири вградени колекции. Изборът на правилната прави кода по-прост и по-бърз.

| Тип | Запис | Подреден | Променлив | Дубликати |
|---|---|---|---|---|
| **list** | \`[1, 2, 3]\` | да | да | да |
| **tuple** | \`(1, 2, 3)\` | да | **не** | да |
| **set** | \`{1, 2, 3}\` | не | да | **не** |
| **dict** | \`{'име': 'Ана'}\` | да (по реда на добавяне) | да | ключовете — не |

### list — списък
~~~
nums = [5, 3, 8]
nums.append(1)        # добавя в края → [5, 3, 8, 1]
nums.insert(0, 9)     # вмъква на позиция 0
nums.remove(3)        # маха първата стойност 3
last = nums.pop()     # маха и връща последния
nums.sort()           # сортира на място; sorted(nums) връща нов списък
~~~
Индексирането и срезовете работят като при низовете. \`len(lst)\`, \`sum(lst)\`, \`min(lst)\`, \`max(lst)\` са вградени.

### tuple — кортеж
Като списък, но не може да се променя. Подходящ за неща, които „вървят заедно“: координати \`(x, y)\`, връщане на няколко стойности от функция. **Разопаковане**: \`x, y = point\`.

### set — множество
Пази само **уникални** стойности и проверката \`x in s\` е мигновена дори за милиони елементи. Операции: \`a | b\` (обединение), \`a & b\` (сечение), \`a - b\` (разлика). Бърз начин да махнеш дубликати: \`list(set(lst))\` (но редът се губи). Празно множество е \`set()\` — \`{}\` е празен речник!

### dict — речник
Двойки **ключ → стойност**; търсенето по ключ е мигновено.
~~~
user = {'име': 'Боби', 'ниво': 3}
user['език'] = 'Python'         # добавяне/промяна
user.get('възраст', 0)          # 0 вместо KeyError, ако липсва
for key, value in user.items(): ...
~~~
Ключовете трябва да са **непроменливи** (низ, число, кортеж). \`d1 | d2\` обединява два речника.

### Броене с речник
Шаблонът „брояч“ е навсякъде — честота на думи, гласове, продажби:
~~~
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
~~~
Стандартната библиотека има и готов \`collections.Counter\`.

### List comprehension
Кратък запис за създаване на списък: \`[израз for x in колекция if условие]\`.
\`[x * x for x in range(10) if x % 2 == 0]\` → \`[0, 4, 16, 36, 64]\`. Аналогично има **dict** и **set** comprehension: \`{w: len(w) for w in words}\`.

### Капан: копие или същият обект?
\`b = a\` **не** копира списъка — двете имена сочат към един обект и промяна през \`b\` се вижда в \`a\`. Копие: \`b = a.copy()\` или \`b = a[:]\`.

### Научи повече
- [Data Structures (официален урок)](https://docs.python.org/3/tutorial/datastructures.html)
- [collections — Counter, defaultdict, deque](https://docs.python.org/3/library/collections.html)
`, md`
Python has four built-in collections. Picking the right one makes code simpler and faster.

| Type | Literal | Ordered | Mutable | Duplicates |
|---|---|---|---|---|
| **list** | \`[1, 2, 3]\` | yes | yes | yes |
| **tuple** | \`(1, 2, 3)\` | yes | **no** | yes |
| **set** | \`{1, 2, 3}\` | no | yes | **no** |
| **dict** | \`{'name': 'Ann'}\` | yes (insertion order) | yes | keys — no |

### list
~~~
nums = [5, 3, 8]
nums.append(1)        # add at the end → [5, 3, 8, 1]
nums.insert(0, 9)     # insert at position 0
nums.remove(3)        # remove the first value 3
last = nums.pop()     # remove and return the last item
nums.sort()           # sort in place; sorted(nums) returns a new list
~~~
Indexing and slicing work just like with strings. \`len(lst)\`, \`sum(lst)\`, \`min(lst)\`, \`max(lst)\` are built in.

### tuple
Like a list, but it cannot be changed. Good for things that “belong together”: coordinates \`(x, y)\`, returning several values from a function. **Unpacking**: \`x, y = point\`.

### set
Holds only **unique** values, and \`x in s\` is instant even for millions of items. Operations: \`a | b\` (union), \`a & b\` (intersection), \`a - b\` (difference). A quick way to drop duplicates: \`list(set(lst))\` (but the order is lost). An empty set is \`set()\` — \`{}\` is an empty dict!

### dict — dictionary
**Key → value** pairs; lookup by key is instant.
~~~
user = {'name': 'Bobby', 'level': 3}
user['language'] = 'Python'     # add or change
user.get('age', 0)              # 0 instead of KeyError if missing
for key, value in user.items(): ...
~~~
Keys must be **immutable** (a string, number, tuple). \`d1 | d2\` merges two dicts.

### Counting with a dict
The “counter” pattern is everywhere — word frequencies, votes, sales:
~~~
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
~~~
The standard library also has a ready-made \`collections.Counter\`.

### List comprehensions
A compact way to build a list: \`[expression for x in collection if condition]\`.
\`[x * x for x in range(10) if x % 2 == 0]\` → \`[0, 4, 16, 36, 64]\`. There are also **dict** and **set** comprehensions: \`{w: len(w) for w in words}\`.

### Trap: a copy or the same object?
\`b = a\` does **not** copy the list — both names refer to one object, and a change through \`b\` shows up in \`a\`. Make a copy with \`b = a.copy()\` or \`b = a[:]\`.

### Learn more
- [Data Structures (official tutorial)](https://docs.python.org/3/tutorial/datastructures.html)
- [collections — Counter, defaultdict, deque](https://docs.python.org/3/library/collections.html)
`),
      example: {
        code: L(py`basket = ['Ябълка', 'Кифла', 'Кола']
basket.append('Дюля')
print(basket, len(basket))
print('Махнах:', basket.pop())

zoo = ('Кенгуру', 'Леопард', 'Лос')
a, b, c = zoo          # разопаковане на кортеж
print(b)

bag = {'червено', 'зелено', 'синьо'}
box = {'червено', 'лилаво'}
print('Общи:', bag & box, ' Всички:', bag | box)

user = {'име': 'Боби', 'език': 'Python'}
user['ниво'] = 3
for key, value in user.items():
    print(key, '=', value)

squares = [x * x for x in range(10) if x % 2 == 0]
print(squares)

# капан: псевдоним, не копие
a = [1, 2]; b = a; b.append(3)
print('a =', a, '← промени се и a!')`, py`basket = ['Apple', 'Bun', 'Cola']
basket.append('Quince')
print(basket, len(basket))
print('Removed:', basket.pop())

zoo = ('Kangaroo', 'Leopard', 'Moose')
a, b, c = zoo          # tuple unpacking
print(b)

bag = {'red', 'green', 'blue'}
box = {'red', 'purple'}
print('Common:', bag & box, ' All:', bag | box)

user = {'name': 'Bobby', 'language': 'Python'}
user['level'] = 3
for key, value in user.items():
    print(key, '=', value)

squares = [x * x for x in range(10) if x % 2 == 0]
print(squares)

# trap: an alias, not a copy
a = [1, 2]; b = a; b.append(3)
print('a =', a, '← a changed too!')`)
      },
      quiz: [
        { q: L('Коя колекция НЕ позволява повтарящи се стойности?', 'Which collection does NOT allow duplicate values?'), options: ['list', 'tuple', 'set', L('dict (стойностите)', 'dict (the values)')], answer: 2, explain: L('set пази само уникални елементи.', 'A set keeps only unique items.') },
        { q: L("Какво прави d.get('x', 0), ако ключ 'x' липсва?", "What does d.get('x', 0) do if key 'x' is missing?"), options: ['KeyError', L('Връща None', 'Returns None'), L('Връща 0', 'Returns 0'), L('Добавя x', 'Adds x')], answer: 2, explain: L('get връща стойността по подразбиране, без грешка.', 'get returns the default value, no error.') },
        { q: L('Какво дава [x*2 for x in range(3)]?', 'What does [x*2 for x in range(3)] give?'), options: ['[0, 2, 4]', '[2, 4, 6]', '[0, 1, 2]', '[1, 2, 3]'], answer: 0, explain: L('range(3) е 0,1,2 → удвоени: 0,2,4.', 'range(3) is 0,1,2 → doubled: 0,2,4.') },
        { q: L('a = [1]; b = a; b.append(2). Какво е a?', 'a = [1]; b = a; b.append(2). What is a?'), options: ['[1]', '[1, 2]', '[2]', L('Грешка', 'Error')], answer: 1, explain: L('b = a не копира — и двете имена сочат към един списък.', 'b = a does not copy — both names refer to one list.') }
      ],
      challenge: {
        task: L(md`Напиши \`word_count(text)\`, която връща **речник** колко пъти се среща всяка дума (Inden, „Most Frequent Elements“).
- думите се разделят с \`split()\`
- сравнявай **без** значение на главни/малки букви (преобразувай към малки)

\`word_count('Котка куче котка')\` → \`{'котка': 2, 'куче': 1}\``, md`Write \`word_count(text)\` that returns a **dict** of how many times each word occurs (Inden, “Most Frequent Elements”).
- split the words with \`split()\`
- compare **regardless** of case (convert to lower case)

\`word_count('Cat dog cat')\` → \`{'cat': 2, 'dog': 1}\``),
        starter: L(py`def word_count(text):
    counts = {}
    return counts

print(word_count('Котка куче котка'))`, py`def word_count(text):
    counts = {}
    return counts

print(word_count('Cat dog cat'))`),
        solution: L(py`def word_count(text):
    counts = {}
    for w in text.lower().split():
        counts[w] = counts.get(w, 0) + 1
    return counts

print(word_count('Котка куче котка'))`, py`def word_count(text):
    counts = {}
    for w in text.lower().split():
        counts[w] = counts.get(w, 0) + 1
    return counts

print(word_count('Cat dog cat'))`),
        hints: [L('text.lower().split() дава списък с думите.', 'text.lower().split() gives the list of words.'), 'counts[w] = counts.get(w, 0) + 1'],
        tests: [
          { name: L('основен пример', 'basic example'), code: L(py`r = word_count('Котка куче котка'); assert r == {'котка': 2, 'куче': 1}, f'получих {r}'`, py`r = word_count('Cat dog cat'); assert r == {'cat': 2, 'dog': 1}, f'got {r}'`) },
          { name: L('празен текст', 'empty text'), code: py`assert word_count('') == {}` },
          { name: L('главни букви', 'upper case'), code: py`assert word_count('A a A b')['a'] == 3` }
        ]
      }
    },
    // ───────────────────────────────────────────── 6
    {
      id: 'functions',
      title: L('Функции и генератори', 'Functions and generators'),
      emoji: '⚙️',
      xp: 90,
      source: L('McGrath, гл. 4 „Defining functions“ (Understanding scope … Producing generators, Handling exceptions, Debugging assertions)', 'McGrath, ch. 4 “Defining functions” (Understanding scope … Producing generators, Handling exceptions, Debugging assertions)'),
      theory: L(md`
Функцията е **именуван блок код за многократна употреба**. Тя разделя голяма задача на малки, проверими части.

### Дефиниране
~~~
def area(width, height=1):      # height има стойност по подразбиране
    """Връща площта на правоъгълник."""   # docstring — описание
    return width * height

area(3, 4)              # позиционни аргументи → 12
area(height=2, width=5) # именувани аргументи → 10
~~~
- \`return\` **прекратява** функцията и връща стойност. Без \`return\` резултатът е \`None\`.
- \`print\` само показва на екрана; \`return\` дава стойност, с която можеш да продължиш да смяташ. Тестовете тук проверяват **върнатата** стойност.
- \`*args\` събира произволен брой позиционни аргументи в кортеж, \`**kwargs\` — именувани в речник.

### Обхват (scope)
Променливите, създадени във функция, са **локални** — не се виждат отвън и изчезват след края ѝ. Функцията може да **чете** глобални променливи, но ако **присвоиш** на същото име вътре, Python го смята за локално (оттам \`UnboundLocalError\`). \`global x\` позволява промяна — но по-добре върни нова стойност.

### Функциите са стойности
Функция може да се пази в променлива, да се подава като аргумент (**callback**) или да се връща. \`lambda\` е кратка анонимна функция с един израз: \`sorted(words, key=lambda w: len(w))\`.

### Генератори
Функция с \`yield\` е **генератор**. При всяко \`yield\` тя връща стойност и „замръзва“; при следващото \`next()\` продължава оттам. Генераторът създава стойностите **при поискване**, затова може да е безкраен и почти не заема памет.
~~~
def count_up(n):
    i = 1
    while i <= n:
        yield i
        i += 1
list(count_up(3))   # [1, 2, 3]
~~~

### Изключения
Когато нещо се провали, Python „хвърля“ изключение. Можеш да го хванеш:
~~~
try:
    x = int(text)
except ValueError as e:     # само очакваната грешка
    print('Не е число:', e)
else:
    print('Успех')          # ако няма грешка
finally:
    print('Винаги')         # почистване
~~~
Хващай **конкретни** изключения, не всичко с голо \`except:\` — иначе скриваш истински бъгове. \`raise ValueError('…')\` хвърля твое изключение.

### assert
\`assert условие, 'съобщение'\` спира програмата с \`AssertionError\`, ако условието е лъжа. Служи за проверки при разработка — точно така работят тестовете в PyQuest.

### Научи повече
- [Defining Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
- [Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Generators (Functional Programming HOWTO)](https://docs.python.org/3/howto/functional.html#generators)
`, md`
A function is a **named, reusable block of code**. It splits a big task into small, testable pieces.

### Defining a function
~~~
def area(width, height=1):      # height has a default value
    """Return the area of a rectangle."""   # docstring — a description
    return width * height

area(3, 4)              # positional arguments → 12
area(height=2, width=5) # keyword arguments → 10
~~~
- \`return\` **ends** the function and hands back a value. Without \`return\` the result is \`None\`.
- \`print\` only shows something on screen; \`return\` gives you a value you can keep computing with. The tests here check the **returned** value.
- \`*args\` collects any number of positional arguments into a tuple, \`**kwargs\` collects keyword ones into a dict.

### Scope
Variables created inside a function are **local** — invisible outside and gone when it ends. A function can **read** global variables, but if you **assign** to the same name inside, Python treats it as local (hence \`UnboundLocalError\`). \`global x\` allows changing it — but returning a new value is usually better.

### Functions are values
A function can be stored in a variable, passed as an argument (a **callback**) or returned. \`lambda\` is a short anonymous one-expression function: \`sorted(words, key=lambda w: len(w))\`.

### Generators
A function containing \`yield\` is a **generator**. At each \`yield\` it hands out a value and “freezes”; the next \`next()\` resumes from there. A generator produces values **on demand**, so it can be infinite and uses almost no memory.
~~~
def count_up(n):
    i = 1
    while i <= n:
        yield i
        i += 1
list(count_up(3))   # [1, 2, 3]
~~~

### Exceptions
When something fails, Python “raises” an exception. You can catch it:
~~~
try:
    x = int(text)
except ValueError as e:     # only the expected error
    print('Not a number:', e)
else:
    print('Success')        # if there was no error
finally:
    print('Always')         # clean-up
~~~
Catch **specific** exceptions, not everything with a bare \`except:\` — otherwise you hide real bugs. \`raise ValueError('…')\` raises your own exception.

### assert
\`assert condition, 'message'\` stops the program with \`AssertionError\` if the condition is false. It is meant for checks during development — exactly how PyQuest’s tests work.

### Learn more
- [Defining Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
- [Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Generators (Functional Programming HOWTO)](https://docs.python.org/3/howto/functional.html#generators)
`),
      example: {
        code: L(py`def power(x, n=2):
    """Степен с подразбиращ се показател 2."""
    return x ** n

print(power(5), power(2, n=10))
print(power.__doc__)

callbacks = [lambda x: x ** 2, lambda x: x ** 3]
for f in callbacks:
    print('Резултат:', f(3))

words = ['слон', 'ябълка', 'ох']
print(sorted(words, key=lambda w: len(w)))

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
    print('...но денят е хубав.')`, py`def power(x, n=2):
    """Power with a default exponent of 2."""
    return x ** n

print(power(5), power(2, n=10))
print(power.__doc__)

callbacks = [lambda x: x ** 2, lambda x: x ** 3]
for f in callbacks:
    print('Result:', f(3))

words = ['elephant', 'apple', 'ox']
print(sorted(words, key=lambda w: len(w)))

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
        raise ValueError('invalid day')
except ValueError as msg:
    print('Caught an error:', msg)
finally:
    print('...but it is a nice day.')`)
      },
      quiz: [
        { q: L('Какво връща функция без return?', 'What does a function without return return?'), options: ['0', "''", 'None', L('Грешка', 'An error')], answer: 2, explain: L('По подразбиране се връща None.', 'None is returned by default.') },
        { q: L('Коя ключова дума превръща функция в генератор?', 'Which keyword turns a function into a generator?'), options: ['return', 'yield', 'lambda', 'async'], answer: 1, explain: L('yield „замразява“ състоянието и връща стойност.', 'yield “freezes” the state and hands out a value.') },
        { q: L('Кой блок се изпълнява винаги — с или без грешка?', 'Which block always runs — error or not?'), options: ['try', 'except', 'else', 'finally'], answer: 3, explain: L('finally се изпълнява винаги.', 'finally always runs.') },
        { q: L('Защо голото except: е лоша идея?', 'Why is a bare except: a bad idea?'), options: [L('По-бавно е', 'It is slower'), L('Скрива и неочаквани грешки (бъгове)', 'It also hides unexpected errors (bugs)'), L('Не е позволено в Python 3', 'It is not allowed in Python 3'), L('Не хваща ValueError', 'It does not catch ValueError')], answer: 1, explain: L('Хващай само грешките, които очакваш и знаеш как да обработиш.', 'Only catch errors you expect and know how to handle.') }
      ],
      challenge: {
        task: L(md`Две задачи в една:

1. \`fib_list(n)\` — връща списък с първите **n** числа на Фибоначи (1, 1, 2, 3, 5…). Използвай **генератор** \`fib_gen\` с \`yield\`.
2. \`safe_div(a, b)\` — връща \`a / b\`, а при деление на нула — \`None\` (хвани \`ZeroDivisionError\` с try/except).`, md`Two tasks in one:

1. \`fib_list(n)\` — returns a list of the first **n** Fibonacci numbers (1, 1, 2, 3, 5…). Use a **generator** \`fib_gen\` with \`yield\`.
2. \`safe_div(a, b)\` — returns \`a / b\`, or \`None\` when dividing by zero (catch \`ZeroDivisionError\` with try/except).`),
        starter: L(py`def fib_gen():
    # безкраен генератор: 1, 1, 2, 3, 5, ...
    yield 1

def fib_list(n):
    result = []
    return result

def safe_div(a, b):
    return a / b

print(fib_list(10))
print(safe_div(1, 0))`, py`def fib_gen():
    # infinite generator: 1, 1, 2, 3, 5, ...
    yield 1

def fib_list(n):
    result = []
    return result

def safe_div(a, b):
    return a / b

print(fib_list(10))
print(safe_div(1, 0))`),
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
        hints: [L('В генератора: a, b = b, a + b в безкраен while True цикъл.', 'In the generator: a, b = b, a + b inside an infinite while True loop.'), L('next(g) взима следващата стойност от генератора.', 'next(g) takes the next value from the generator.')],
        tests: [
          { name: 'fib_list(7)', code: L(py`r = fib_list(7); assert r == [1, 1, 2, 3, 5, 8, 13], f'получих {r}'`, py`r = fib_list(7); assert r == [1, 1, 2, 3, 5, 8, 13], f'got {r}'`) },
          { name: 'fib_list(0)', code: py`assert fib_list(0) == []` },
          { name: L('генератор', 'generator'), code: L(py`import inspect; assert inspect.isgeneratorfunction(fib_gen), 'fib_gen трябва да използва yield'`, py`import inspect; assert inspect.isgeneratorfunction(fib_gen), 'fib_gen must use yield'`) },
          { name: 'safe_div(6, 3)', code: py`assert safe_div(6, 3) == 2` },
          { name: 'safe_div(1, 0)', code: py`assert safe_div(1, 0) is None` }
        ]
      }
    },
    // ───────────────────────────────────────────── 7 BOSS
    {
      id: 'oop',
      title: L('БОС: Класове и обекти', 'BOSS: Classes and objects'),
      emoji: '🐉',
      boss: true,
      xp: 150,
      source: L('McGrath, гл. 7 „Programming objects“; Inden, гл. 5 (упр. 2 Your Own Stack, упр. 7 Well-Formed Braces)', 'McGrath, ch. 7 “Programming objects”; Inden, ch. 5 (Exercise 2 Your Own Stack, Exercise 7 Well-Formed Braces)'),
      theory: L(md`
**Обектно-ориентираното програмиране (ООП)** обединява **данни** и **поведение** в обекти. Класът е **шаблон** („чертеж на къща“), а обектът (инстанцията) — конкретна къща, построена по него.

### Клас и инстанция
~~~
class Dog:
    species = 'Canis familiaris'     # атрибут на класа — общ за всички

    def __init__(self, name, age):   # конструктор
        self.name = name             # атрибути на инстанцията
        self.age = age

    def bark(self):                  # метод
        return f'{self.name}: Бау!'

rex = Dog('Рекс', 3)
rex.bark()          # 'Рекс: Бау!'
~~~
- \`__init__\` се извиква автоматично при създаване на обект и задава началното състояние.
- \`self\` е самият обект; Python го подава автоматично като първи аргумент на всеки метод.
- Атрибут, зададен в тялото на класа, е **общ** за всички инстанции; зададен чрез \`self.\` — собствен за всяка.

### Трите стълба на ООП
1. **Капсулиране** — данните и методите, които работят с тях, живеят заедно. По конвенция име с \`_\` отпред (\`_balance\`) означава „вътрешно, не пипай отвън“.
2. **Наследяване** — \`class Puppy(Dog):\` получава всичко от \`Dog\` и може да добави или промени. \`super().__init__(...)\` извиква конструктора на родителя.
3. **Полиморфизъм** — различни класове имат методи с еднакво име, а кодът, който ги вика, не се интересува от конкретния клас. Python използва **„duck typing“**: ако обектът има метод \`talk()\`, може да „говори“ — независимо от рода му.

### Специални („dunder“) методи
Методи с двойни долни черти позволяват обектите ти да работят с вградените оператори: \`__str__\` (какво показва \`print\`), \`__len__\` (\`len(obj)\`), \`__eq__\` (\`==\`), \`__add__\` (\`+\`).

### Стек — класическа структура
**Стекът** е „последен влязъл — пръв излязъл“ (LIFO), като купчина чинии: \`push\` слага отгоре, \`pop\` взима отгоре, \`peek\` поглежда без да маха. Inden го реализира като клас върху списък — точно това ще направиш.

**Защо стек за скоби?** При \`{[()]}\` всяка затваряща скоба трябва да съвпада с **последната незатворена** отваряща — точно елементът на върха на стека. Ако стекът е празен твърде рано, или не е празен накрая, скобите са грешни.

### Научи повече
- [Classes (официален урок)](https://docs.python.org/3/tutorial/classes.html)
- [Data model — специални методи](https://docs.python.org/3/reference/datamodel.html#special-method-names)
`, md`
**Object-oriented programming (OOP)** bundles **data** and **behaviour** into objects. A class is a **template** (“a house blueprint”) and an object (an instance) is a concrete house built from it.

### Class and instance
~~~
class Dog:
    species = 'Canis familiaris'     # class attribute — shared by all

    def __init__(self, name, age):   # constructor
        self.name = name             # instance attributes
        self.age = age

    def bark(self):                  # method
        return f'{self.name}: Woof!'

rex = Dog('Rex', 3)
rex.bark()          # 'Rex: Woof!'
~~~
- \`__init__\` runs automatically when an object is created and sets its initial state.
- \`self\` is the object itself; Python passes it automatically as the first argument of every method.
- An attribute set in the class body is **shared** by all instances; one set through \`self.\` belongs to each instance.

### The three pillars of OOP
1. **Encapsulation** — data and the methods that work on it live together. By convention a leading \`_\` (\`_balance\`) means “internal, don’t touch from outside”.
2. **Inheritance** — \`class Puppy(Dog):\` gets everything from \`Dog\` and can add or change things. \`super().__init__(...)\` calls the parent’s constructor.
3. **Polymorphism** — different classes have methods with the same name, and the code that calls them doesn’t care about the exact class. Python uses **“duck typing”**: if an object has a \`talk()\` method, it can talk — whatever its type.

### Special (“dunder”) methods
Methods with double underscores let your objects work with built-in operators: \`__str__\` (what \`print\` shows), \`__len__\` (\`len(obj)\`), \`__eq__\` (\`==\`), \`__add__\` (\`+\`).

### The stack — a classic structure
A **stack** is “last in, first out” (LIFO), like a pile of plates: \`push\` puts on top, \`pop\` takes from the top, \`peek\` looks without removing. Inden implements it as a class on top of a list — exactly what you will do.

**Why a stack for brackets?** In \`{[()]}\` every closing bracket must match the **most recent unclosed** opening one — exactly the item on top of the stack. If the stack empties too early, or is not empty at the end, the brackets are wrong.

### Learn more
- [Classes (official tutorial)](https://docs.python.org/3/tutorial/classes.html)
- [Data model — special method names](https://docs.python.org/3/reference/datamodel.html#special-method-names)
`),
      example: {
        code: L(py`class Critter:
    count = 0
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
        Critter.count += 1
    def talk(self):
        return f'{self.name} казва: {self.sound}'
    def __str__(self):
        return f'<{type(self).__name__} {self.name}>'

class Duck(Critter):
    def __init__(self, name):
        super().__init__(name, 'Квак!')
    def talk(self):          # override
        return super().talk() + ' 🦆'

class Mouse(Critter):
    def __init__(self, name):
        super().__init__(name, 'Скуик!')

for c in [Duck('Доналд'), Mouse('Мики')]:
    print(c, '→', c.talk())       # полиморфизъм
print('Създадени:', Critter.count)`, py`class Critter:
    count = 0
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
        Critter.count += 1
    def talk(self):
        return f'{self.name} says: {self.sound}'
    def __str__(self):
        return f'<{type(self).__name__} {self.name}>'

class Duck(Critter):
    def __init__(self, name):
        super().__init__(name, 'Quack!')
    def talk(self):          # override
        return super().talk() + ' 🦆'

class Mouse(Critter):
    def __init__(self, name):
        super().__init__(name, 'Squeak!')

for c in [Duck('Donald'), Mouse('Mickey')]:
    print(c, '→', c.talk())       # polymorphism
print('Created:', Critter.count)`)
      },
      quiz: [
        { q: L('Кой метод се извиква автоматично при създаване на обект?', 'Which method runs automatically when an object is created?'), options: ['__new_object__', '__init__', 'create()', '__main__'], answer: 1, explain: L('__init__ инициализира новата инстанция.', '__init__ initialises the new instance.') },
        { q: L('Какво означава „duck typing“?', 'What does “duck typing” mean?'), options: [L('Типовете се проверяват при компилация', 'Types are checked at compile time'), L('Важи какво умее обектът, не какъв клас е', 'What matters is what an object can do, not its class'), L('Само класове Duck', 'Only Duck classes'), L('Множествено наследяване', 'Multiple inheritance')], answer: 1, explain: L('Ако обектът има нужните методи — използва се.', 'If the object has the needed methods, it can be used.') },
        { q: L('Стекът работи по принципа…', 'A stack works on the principle…'), options: ['FIFO', 'LIFO', L('случаен ред', 'random order'), L('сортиран ред', 'sorted order')], answer: 1, explain: L('Last In, First Out — последният влязъл излиза пръв.', 'Last In, First Out.') },
        { q: L('Какво прави super().__init__(...) в наследник?', 'What does super().__init__(...) do in a subclass?'), options: [L('Създава нов клас', 'Creates a new class'), L('Извиква конструктора на родителския клас', 'Calls the parent class constructor'), L('Изтрива обекта', 'Deletes the object'), L('Нищо', 'Nothing')], answer: 1, explain: L('Така наследникът преизползва инициализацията на родителя.', 'This lets the subclass reuse the parent’s initialisation.') }
      ],
      challenge: {
        task: L(md`**Босът изисква два удара:**

1. Клас \`Stack\` с методи \`push(x)\`, \`pop()\` (връща горния елемент), \`peek()\` (вижда го без да маха), \`is_empty()\` и \`size()\`.
2. Функция \`check_braces(text)\`, която с помощта на твоя \`Stack\` проверява дали скобите \`()[]{}\` са правилно затворени (Inden, „Well-Formed Braces“).

\`check_braces('{[()]}')\` → \`True\`, \`check_braces('(]')\` → \`False\`, \`check_braces('((')\` → \`False\``, md`**The boss needs two hits:**

1. A class \`Stack\` with methods \`push(x)\`, \`pop()\` (returns the top item), \`peek()\` (looks at it without removing), \`is_empty()\` and \`size()\`.
2. A function \`check_braces(text)\` that uses your \`Stack\` to check whether the brackets \`()[]{}\` are properly closed (Inden, “Well-Formed Braces”).

\`check_braces('{[()]}')\` → \`True\`, \`check_braces('(]')\` → \`False\`, \`check_braces('((')\` → \`False\``),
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
        hints: [L('Отваряща скоба → push. Затваряща → pop и сравни със съответната отваряща.', 'Opening bracket → push. Closing → pop and compare with the matching opening one.'), L('Накрая стекът трябва да е празен.', 'At the end the stack must be empty.')],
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
