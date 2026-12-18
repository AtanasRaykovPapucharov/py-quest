// Свят 2 — Математика с Python
// Източници: M. Inden „Python Challenges“ (гл. 2, 3); N. McIntyre „Learn Calculus with Python“ (2027);
// B. Rayfield „Applied Math with Python“ (2026)
const py = String.raw

export default {
  id: 'math',
  title: 'Планината на числата',
  subtitle: 'Прости числа, рекурсия, производни, интеграли, матрици',
  icon: 'functions',
  emoji: '🧮',
  color: '#ffd43b',
  unlockStars: 6,
  books: ['M. Inden — Python Challenges (2022)', 'N. McIntyre — Learn Calculus with Python (2027)', 'B. Rayfield — Applied Math with Python (2026)'],
  levels: [
    {
      id: 'primes',
      title: 'Ловци на прости числа',
      emoji: '🔢',
      xp: 70,
      source: 'Inden, гл. 2 „Mathematical Problems“ (Prime Numbers)',
      theory: `
**Делимост:** \`a % b == 0\` означава, че b дели a без остатък. Оттук се раждат много задачи — четни числа, делители, перфектни числа.

**Просто число** има точно два делителя: 1 и себе си (2, 3, 5, 7, 11…).

**Решето на Ератостен** — бърз начин да намериш всички прости числа до N:
1. Направи списък \`is_prime\` с \`True\` за всяко число от 0 до N (0 и 1 → \`False\`).
2. За всяко число \`i\`, което още е \`True\`, задраскай кратните му: \`i*i, i*i+i, …\`
3. Останалите \`True\` са простите числа.

Достатъчно е да стигнеш до \`√N\` — ако число има делител, единият е ≤ √N.

**Перфектно число** е равно на сбора от делителите си без самото него: 6 = 1 + 2 + 3.
`,
      example: {
        code: py`def divisors(n):
    return [d for d in range(1, n) if n % d == 0]

for n in range(2, 30):
    if sum(divisors(n)) == n:
        print(n, 'е перфектно:', divisors(n))

def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

print([n for n in range(50) if is_prime(n)])`
      },
      quiz: [
        { q: 'Кое от тези е просто число?', options: ['21', '27', '29', '33'], answer: 2, explain: '29 се дели само на 1 и 29. 21=3·7, 27=3·9, 33=3·11.' },
        { q: 'До кое число е достатъчно да търсим делител на n?', options: ['n/2', '√n', 'n-1', 'log n'], answer: 1, explain: 'Ако n = a·b и a ≤ b, то a ≤ √n.' },
        { q: 'Кое е перфектно число?', options: ['12', '28', '30', '16'], answer: 1, explain: '28 = 1 + 2 + 4 + 7 + 14.' }
      ],
      challenge: {
        task: `Реализирай **решетото на Ератостен**: \`calc_primes_up_to(n)\` връща списък с всички прости числа ≤ n (Inden, упр. 4).

\`calc_primes_up_to(20)\` → \`[2, 3, 5, 7, 11, 13, 17, 19]\``,
        starter: py`def calc_primes_up_to(n):
    is_prime = [True] * (n + 1)
    # 0 и 1 не са прости; задраскай кратните
    return []

print(calc_primes_up_to(20))`,
        solution: py`def calc_primes_up_to(n):
    if n < 2:
        return []
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    i = 2
    while i * i <= n:
        if is_prime[i]:
            for j in range(i * i, n + 1, i):
                is_prime[j] = False
        i += 1
    return [k for k in range(n + 1) if is_prime[k]]

print(calc_primes_up_to(20))`,
        hints: ['Вложен цикл: for j in range(i * i, n + 1, i): is_prime[j] = False', 'Накрая: [k for k in range(n + 1) if is_prime[k]]'],
        tests: [
          { name: 'до 20', code: py`r = calc_primes_up_to(20); assert r == [2, 3, 5, 7, 11, 13, 17, 19], f'получих {r}'` },
          { name: 'до 2', code: py`assert calc_primes_up_to(2) == [2]` },
          { name: 'до 1', code: py`assert calc_primes_up_to(1) == []` },
          { name: 'брой до 1000', code: py`assert len(calc_primes_up_to(1000)) == 168, 'под 1000 има 168 прости числа'` }
        ]
      }
    },
    {
      id: 'recursion',
      title: 'Рекурсивната кула',
      emoji: '🌀',
      xp: 80,
      source: 'Inden, гл. 3 „Recursion“ (GCD, Fibonacci, Process Digits)',
      theory: `
**Рекурсивна** е функция, която **извиква сама себе си** с по-малка задача. Винаги ѝ трябват две части:

1. **Базов случай** — кога да спре (иначе → \`RecursionError\`).
2. **Рекурсивна стъпка** — свежда задачата към по-малка.

\`\`\`
n! = n · (n-1)!      0! = 1
fib(n) = fib(n-1) + fib(n-2)
\`\`\`

**Алгоритъм на Евклид** за НОД (най-голям общ делител):
- \`gcd(a, 0) = a\`
- \`gcd(a, b) = gcd(b, a % b)\`

Наивният рекурсивен Фибоначи е **бавен** — пресмята едно и също много пъти. Решение: **мемоизация** (\`functools.lru_cache\`) или цикъл.
`,
      example: {
        code: py`from functools import lru_cache

def factorial(n):
    if n <= 1:          # базов случай
        return 1
    return n * factorial(n - 1)

@lru_cache(maxsize=None)
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

print('10! =', factorial(10))
print('fib(80) =', fib(80))

def count_down(n):
    if n == 0:
        print('Старт! 🚀')
        return
    print(n)
    count_down(n - 1)

count_down(3)`
      },
      quiz: [
        { q: 'Какво се случва, ако рекурсивна функция няма базов случай?', options: ['Връща 0', 'RecursionError', 'Безкраен цикъл без грешка', 'SyntaxError'], answer: 1, explain: 'Стекът от извиквания се препълва → RecursionError.' },
        { q: 'Колко е gcd(48, 18)?', options: ['3', '6', '9', '18'], answer: 1, explain: '48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0 → 6.' },
        { q: 'Защо наивният рекурсивен fib(40) е бавен?', options: ['Python е бавен', 'Изчислява едни и същи стойности многократно', 'Числата са големи', 'Липсва return'], answer: 1, explain: 'Броят извиквания расте експоненциално. Мемоизацията го решава.' }
      ],
      challenge: {
        task: `Напиши **рекурсивно** (без цикли!):

1. \`gcd(a, b)\` — НОД по алгоритъма на Евклид
2. \`digit_sum(n)\` — сбор на цифрите на неотрицателно число: \`digit_sum(1234)\` → \`10\`

💡 Последната цифра е \`n % 10\`, а останалото число — \`n // 10\`.`,
        starter: py`def gcd(a, b):
    pass

def digit_sum(n):
    pass

print(gcd(48, 18), digit_sum(1234))`,
        solution: py`def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)

def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(gcd(48, 18), digit_sum(1234))`,
        hints: ['gcd: ако b == 0 върни a, иначе върни gcd(b, a % b).', 'digit_sum: базов случай n < 10.'],
        tests: [
          { name: 'gcd(48, 18)', code: py`assert gcd(48, 18) == 6` },
          { name: 'gcd(17, 5)', code: py`assert gcd(17, 5) == 1` },
          { name: 'digit_sum(1234)', code: py`assert digit_sum(1234) == 10` },
          { name: 'digit_sum(0)', code: py`assert digit_sum(0) == 0` },
          { name: 'без цикли', code: py`assert 'for ' not in _source and 'while ' not in _source, 'реши задачата с рекурсия, без for/while'` }
        ]
      }
    },
    {
      id: 'numbers',
      title: 'Бройни системи и римски числа',
      emoji: '🏛️',
      xp: 80,
      source: 'Inden, гл. 2 „Roman Numbers“, гл. 3 „Conversions“; McGrath, гл. 2 „Manipulating bits“',
      theory: `
Компютрите мислят в **двоична** система. Всяка позиция е степен на 2: \`00110010\` = 32 + 16 + 2 = **50**.

- \`bin(50)\` → \`'0b110010'\`, \`hex(255)\` → \`'0xff'\`, \`int('110010', 2)\` → 50
- Побитови оператори: \`&  |  ^  ~  <<  >>\`; \`1 << 3\` = 8

**Превръщане в двоична ръчно:** дели на 2 и записвай остатъците отзад напред.

**Римски числа** използват символи I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Ако по-малък символ стои **пред** по-голям, той се изважда: IV = 4, IX = 9, XL = 40, CM = 900.

Алчен (greedy) алгоритъм: тръгни от най-голямата стойност (включително 900, 400, 90, 40, 9, 4) и я изваждай, докато можеш.
`,
      example: {
        code: py`n = 50
print(bin(n), hex(n), oct(n))
print(int('110010', 2))

def to_binary(n):
    digits = ''
    while n > 0:
        digits = str(n % 2) + digits
        n //= 2
    return digits or '0'

for k in [5, 8, 50, 255]:
    print(k, '→', to_binary(k))

print('Изместване:', 1 << 3, 64 >> 2)`
      },
      quiz: [
        { q: 'Колко е двоичното 1011 в десетична система?', options: ['9', '10', '11', '13'], answer: 2, explain: '8 + 0 + 2 + 1 = 11.' },
        { q: 'Как се пише 40 с римски цифри?', options: ['XXXX', 'XL', 'LX', 'IL'], answer: 1, explain: 'X преди L изважда 10 от 50.' },
        { q: 'Колко е 1 << 4?', options: ['4', '5', '8', '16'], answer: 3, explain: 'Изместване наляво с 4 позиции = умножение по 2⁴.' }
      ],
      challenge: {
        task: `Напиши \`to_roman(n)\` за числа от 1 до 3999 (Inden, упр. 7a).

\`to_roman(1994)\` → \`'MCMXCIV'\`, \`to_roman(2026)\` → \`'MMXXVI'\``,
        starter: py`def to_roman(n):
    values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
    symbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']
    result = ''
    return result

print(to_roman(1994))`,
        solution: py`def to_roman(n):
    values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
    symbols = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I']
    result = ''
    for v, s in zip(values, symbols):
        while n >= v:
            result += s
            n -= v
    return result

print(to_roman(1994))`,
        hints: ['Обходи двата списъка заедно със zip(values, symbols).', 'Докато n >= v: добави символа и извади v.'],
        tests: [
          { name: '1994', code: py`r = to_roman(1994); assert r == 'MCMXCIV', f'получих {r!r}'` },
          { name: '2026', code: py`assert to_roman(2026) == 'MMXXVI'` },
          { name: '4 и 9', code: py`assert to_roman(4) == 'IV' and to_roman(9) == 'IX'` },
          { name: '3999', code: py`assert to_roman(3999) == 'MMMCMXCIX'` }
        ]
      }
    },
    {
      id: 'derivatives',
      title: 'Граници и производни',
      emoji: '📈',
      xp: 90,
      source: 'McIntyre, гл. 1 (Estimating Limits) и гл. 3 „Functions and Derivatives“',
      theory: `
**Граница:** какво става с израз, когато една стойност се доближава до нещо. Пример от сложната лихва: \`(1 + 1/n) ** n\` клони към **e ≈ 2.71828**, когато n расте.

**Производната** f'(x) е **скоростта на промяна** на f в точка x — наклонът на допирателната. Дефиниция чрез **диференчното частно**:

\`\`\`
f'(x) ≈ (f(x + h) - f(x)) / h      при много малко h
\`\`\`

По-точна е **централната разлика**:

\`\`\`
f'(x) ≈ (f(x + h) - f(x - h)) / (2h)
\`\`\`

Правила, които ще провериш числено: \`(x²)' = 2x\`, \`(sin x)' = cos x\`, \`(eˣ)' = eˣ\`.

Внимание: прекалено малко h (напр. 1e-15) влошава резултата заради **грешки при закръгляне** на числата с плаваща запетая.
`,
      example: {
        code: py`import math

print('Граница → e')
for n in [1, 10, 100, 10_000, 1_000_000]:
    print(f'n={n:>9}: {(1 + 1/n) ** n:.8f}')
print('math.e  =', math.e)

def forward(f, x, h):
    return (f(x + h) - f(x)) / h

f = lambda x: x ** 2
for h in [1, 0.1, 0.001, 1e-6]:
    print(f'h={h}: f\'(3) ≈ {forward(f, 3, h):.6f}')

import matplotlib.pyplot as plt
xs = [i / 10 for i in range(-30, 31)]
plt.plot(xs, [x**2 for x in xs], label='f(x)=x²')
plt.plot(xs, [6*(x-3)+9 for x in xs], '--', label='допирателна в x=3')
plt.legend(); plt.grid(True); plt.title('Производната е наклон')
plt.show()`
      },
      quiz: [
        { q: 'Към какво клони (1 + 1/n)ⁿ при n → ∞?', options: ['1', '2', 'e ≈ 2.718', '∞'], answer: 2, explain: 'Това е класическата граница, която дефинира e.' },
        { q: 'Колко е производната на x² в x = 3?', options: ['3', '6', '9', '2'], answer: 1, explain: "(x²)' = 2x → 2·3 = 6." },
        { q: 'Защо h = 1e-15 може да даде лош резултат?', options: ['Делим на нула', 'Грешки от закръгляне при float', 'Python не поддържа малки числа', 'Функцията не е непрекъсната'], answer: 1, explain: 'Изваждането на почти равни числа губи точност.' }
      ],
      challenge: {
        task: `Напиши \`derivative(f, x, h=1e-5)\`, която пресмята производната чрез **централна разлика**.

После я използвай: \`derivative(math.sin, 0)\` трябва да е ≈ \`1\` (защото cos 0 = 1).`,
        starter: py`import math

def derivative(f, x, h=1e-5):
    return 0

print(derivative(math.sin, 0))
print(derivative(lambda x: x ** 3, 2))   # очаквано ≈ 12`,
        solution: py`import math

def derivative(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

print(derivative(math.sin, 0))
print(derivative(lambda x: x ** 3, 2))`,
        hints: ['Формулата: (f(x + h) - f(x - h)) / (2 * h)'],
        tests: [
          { name: "sin'(0) ≈ 1", code: py`assert abs(derivative(math.sin, 0) - 1) < 1e-6` },
          { name: "(x³)' в 2 ≈ 12", code: py`d = derivative(lambda x: x**3, 2); assert abs(d - 12) < 1e-4, f'получих {d}'` },
          { name: "exp'(1) ≈ e", code: py`assert abs(derivative(math.exp, 1) - math.e) < 1e-5` },
          { name: 'централна разлика', code: py`d = derivative(lambda x: x**2, 1, h=0.5); assert abs(d - 2) < 1e-9, 'с h=0.5 централната разлика за x² дава точно 2 — провери формулата'` }
        ]
      }
    },
    {
      id: 'integrals',
      title: 'Площ под кривата',
      emoji: '📐',
      xp: 90,
      source: 'McIntyre, гл. 4 „Integrals and the Fundamental Theorem“; Gingrich, §2.7 Integration',
      theory: `
**Определеният интеграл** ∫ₐᵇ f(x) dx е **площта под кривата** между a и b.

**Риманова сума** — нарязваме площта на n тънки правоъгълника с ширина \`dx = (b - a) / n\`:
- **лява** сума: височина f в левия край
- **средна (midpoint)**: височина f в средата — \`f(a + (i + 0.5) * dx)\` — много по-точна!
- **трапецовидно правило**: средното на левия и десния край

С увеличаване на n сумата клони към точната стойност.

**Основна теорема на анализа:** интегрирането и диференцирането са обратни операции. Ако F' = f, то ∫ₐᵇ f(x) dx = F(b) − F(a). Пример: ∫₀¹ x² dx = 1/3.
`,
      example: {
        code: py`def left_sum(f, a, b, n):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(n)) * dx

def trapezoid(f, a, b, n):
    dx = (b - a) / n
    s = (f(a) + f(b)) / 2 + sum(f(a + i * dx) for i in range(1, n))
    return s * dx

f = lambda x: x ** 2
for n in [4, 40, 400]:
    print(f'n={n:4}: лява={left_sum(f, 0, 1, n):.6f}  трапец={trapezoid(f, 0, 1, n):.6f}')
print('Точно: 1/3 =', 1/3)`
      },
      quiz: [
        { q: 'Каква е ширината на един правоъгълник при n парчета от a до b?', options: ['n / (b - a)', '(b - a) / n', 'b - a', '1 / n'], answer: 1, explain: 'Интервалът се разделя на n равни части.' },
        { q: 'Колко е ∫₀¹ x² dx?', options: ['1/2', '1/3', '1', '2'], answer: 1, explain: 'F(x) = x³/3 → F(1) − F(0) = 1/3.' },
        { q: 'Какво свързва Основната теорема на анализа?', options: ['Граници и редове', 'Производни и интеграли', 'Вектори и матрици', 'Вероятност и статистика'], answer: 1, explain: 'Интегрирането е обратно на диференцирането.' }
      ],
      challenge: {
        task: `Напиши \`midpoint(f, a, b, n)\` — **средна** Риманова сума с n правоъгълника.

\`midpoint(lambda x: x**2, 0, 1, 1000)\` ≈ \`0.333333\`

Бонус мисъл: колко е \`4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000)\`? 🥧`,
        starter: py`def midpoint(f, a, b, n):
    dx = (b - a) / n
    total = 0
    return total

print(midpoint(lambda x: x**2, 0, 1, 1000))
print(4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000))`,
        solution: py`def midpoint(f, a, b, n):
    dx = (b - a) / n
    total = 0
    for i in range(n):
        total += f(a + (i + 0.5) * dx)
    return total * dx

print(midpoint(lambda x: x**2, 0, 1, 1000))
print(4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000))`,
        hints: ['Средата на i-тия правоъгълник е a + (i + 0.5) * dx.', 'Не забравяй да умножиш сбора по dx.'],
        tests: [
          { name: '∫x² от 0 до 1', code: py`r = midpoint(lambda x: x**2, 0, 1, 1000); assert abs(r - 1/3) < 1e-6, f'получих {r}'` },
          { name: 'π', code: py`import math; assert abs(4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000) - math.pi) < 1e-6` },
          { name: 'линейна функция', code: py`assert abs(midpoint(lambda x: 2*x + 1, 0, 2, 3) - 6) < 1e-9, 'за права линия средната сума е точна'` }
        ]
      }
    },
    {
      id: 'linalg',
      title: 'БОС: Матрици и NumPy',
      emoji: '🧊',
      boss: true,
      xp: 150,
      source: 'Rayfield, гл. 4 „Linear Algebra for Business and Finance“; McIntyre, гл. 5–6 (NumPy, Linear Transformations)',
      theory: `
**NumPy** е основната библиотека за числа в Python. Масивът \`np.array\` позволява операции **върху всички елементи наведнъж** (векторизация, broadcasting).

- \`a + b\`, \`a * 2\` — поелементно
- \`a @ b\` или \`np.dot(a, b)\` — **скаларно произведение** / матрично умножение
- \`np.linalg.norm(v)\` — дължина на вектор
- \`M.T\` — транспонирана матрица

**Портфейл (по Rayfield):** ако \`w\` са теглата на активите (сбор 1), а \`r\` — възвръщаемостите им, то възвръщаемостта на портфейла е \`w @ r\`. Ако \`R\` е матрица (редове = дни, колони = активи), \`R @ w\` дава възвръщаемостта за всеки ден!

**Линейна трансформация (по McIntyre):** завъртане на точка на ъгъл θ е умножение по матрица:

\`\`\`
[[cos θ, -sin θ],
 [sin θ,  cos θ]]
\`\`\`

⏳ Първото пускане зарежда NumPy — отнема няколко секунди.
`,
      example: {
        code: py`import numpy as np

v = np.array([3, 4])
print('Дължина:', np.linalg.norm(v))
print('2·v =', 2 * v)

A = np.array([[1, 2], [3, 4]])
B = np.array([[0, 1], [1, 0]])
print('A @ B =\n', A @ B)
print('Транспонирана:\n', A.T)

prices = np.array([[100, 50], [102, 49], [105, 51], [103, 53]])
returns = prices[1:] / prices[:-1] - 1      # дневна възвръщаемост
w = np.array([0.6, 0.4])
print('Портфейл по дни:', np.round(returns @ w, 4))

vals, vecs = np.linalg.eig(np.array([[2, 0], [0, 3]]))
print('Собствени стойности:', vals)`
      },
      quiz: [
        { q: 'Какво дава np.array([1,2]) @ np.array([3,4])?', options: ['[3, 8]', '11', '[4, 6]', '10'], answer: 1, explain: 'Скаларно произведение: 1·3 + 2·4 = 11.' },
        { q: 'Каква е дължината на вектора (3, 4)?', options: ['7', '5', '12', '25'], answer: 1, explain: '√(3² + 4²) = 5.' },
        { q: 'Какво прави ротационна матрица с θ = 90° с точката (1, 0)?', options: ['(0, 1)', '(1, 1)', '(-1, 0)', '(0, -1)'], answer: 0, explain: 'Завъртане обратно на часовниковата стрелка на 90°.' }
      ],
      challenge: {
        task: `Използвай **NumPy**:

1. \`portfolio_return(weights, returns)\` — връща възвръщаемостта на портфейла (скаларно произведение).
2. \`rotate(point, degrees)\` — завърта 2D точка около началото на дадения ъгъл (в градуси) чрез ротационна матрица и връща \`np.array\`.

\`rotate([1, 0], 90)\` → ≈ \`[0, 1]\``,
        starter: py`import numpy as np

def portfolio_return(weights, returns):
    return 0.0

def rotate(point, degrees):
    theta = np.radians(degrees)
    R = np.array([[1, 0], [0, 1]])   # поправи матрицата
    return R @ np.array(point)

print(portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]))
print(np.round(rotate([1, 0], 90), 6))`,
        solution: py`import numpy as np

def portfolio_return(weights, returns):
    return float(np.dot(weights, returns))

def rotate(point, degrees):
    theta = np.radians(degrees)
    R = np.array([[np.cos(theta), -np.sin(theta)],
                  [np.sin(theta),  np.cos(theta)]])
    return R @ np.array(point)

print(portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]))
print(np.round(rotate([1, 0], 90), 6))`,
        hints: ['np.dot(weights, returns) прави скаларното произведение.', 'R = [[cos, -sin], [sin, cos]] с theta в радиани.'],
        tests: [
          { name: 'портфейл', code: py`r = portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]); assert abs(r - 0.061) < 1e-9, f'получих {r}'` },
          { name: 'rotate 90°', code: py`assert np.allclose(rotate([1, 0], 90), [0, 1])` },
          { name: 'rotate 180°', code: py`assert np.allclose(rotate([2, 3], 180), [-2, -3])` },
          { name: 'запазва дължината', code: py`p = rotate([3, 4], 37); assert abs(np.linalg.norm(p) - 5) < 1e-9` }
        ]
      }
    }
  ]
}
