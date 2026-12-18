// Practice tasks (★★ / ★★★) for Number Mountain, keyed by lesson id.
// Inspired by Inden (ch. 2 "Mathematical Problems", ch. 3 "Recursion"), McIntyre and Rayfield.
import { L, py, md } from '../i18n.js'

export default {
  primes: [
    {
      stars: 2,
      title: L('Прости множители', 'Prime factors'),
      task: L(md`Напиши \`factorize(n)\` (n ≥ 2) → списък от простите множители във възходящ ред, с повторения.

\`factorize(360)\` → \`[2, 2, 2, 3, 3, 5]\``, md`Write \`factorize(n)\` (n ≥ 2) → the list of prime factors in ascending order, with repeats.

\`factorize(360)\` → \`[2, 2, 2, 3, 3, 5]\``),
      hint: L('Дели на d = 2, 3, 4… докато d·d ≤ n; каквото остане > 1 също е прост множител.', 'Divide by d = 2, 3, 4… while d·d ≤ n; whatever is left > 1 is a prime factor too.'),
      starter: py`def factorize(n):
    return []

print(factorize(360))`,
      solution: py`def factorize(n):
    out, d = [], 2
    while d * d <= n:
        while n % d == 0:
            out.append(d)
            n //= d
        d += 1
    if n > 1:
        out.append(n)
    return out

print(factorize(360))`,
      tests: [
        { name: '360', code: py`assert factorize(360) == [2, 2, 2, 3, 3, 5]` },
        { name: L('просто', 'prime'), code: py`assert factorize(97) == [97] and factorize(2) == [2]` },
        { name: L('голямо', 'large'), code: py`assert factorize(600851475143) == [71, 839, 1471, 6857]` }
      ]
    },
    {
      stars: 3,
      title: L('Близнаци и Голдбах', 'Twins and Goldbach'),
      task: L(md`1. \`twin_primes(limit)\` — всички двойки прости \`(p, p + 2)\` с \`p + 2 ≤ limit\`.
2. \`goldbach(n)\` — за четно n > 2 върни двойката прости \`(p, q)\`, \`p ≤ q\`, \`p + q = n\`, с **най-малко** p. (Догадката на Голдбах: винаги съществува — недоказана от 1742 г.!)`, md`1. \`twin_primes(limit)\` — every pair of primes \`(p, p + 2)\` with \`p + 2 ≤ limit\`.
2. \`goldbach(n)\` — for even n > 2 return the prime pair \`(p, q)\`, \`p ≤ q\`, \`p + q = n\`, with the **smallest** p. (Goldbach’s conjecture: one always exists — unproven since 1742!)`),
      hint: L('Напиши помощна is_prime(n); за Голдбах опитвай p от 2 нагоре, докато p и n − p са прости.', 'Write a helper is_prime(n); for Goldbach try p from 2 upward until both p and n − p are prime.'),
      starter: py`def twin_primes(limit):
    return []

def goldbach(n):
    return None

print(twin_primes(50), goldbach(100))`,
      solution: py`def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

def twin_primes(limit):
    return [(p, p + 2) for p in range(2, limit - 1) if is_prime(p) and is_prime(p + 2)]

def goldbach(n):
    for p in range(2, n // 2 + 1):
        if is_prime(p) and is_prime(n - p):
            return (p, n - p)

print(twin_primes(50), goldbach(100))`,
      tests: [
        { name: 'twin_primes(50)', code: py`assert twin_primes(50) == [(3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43)]` },
        { name: 'goldbach', code: py`assert goldbach(100) == (3, 97) and goldbach(4) == (2, 2) and goldbach(98) == (19, 79)` }
      ]
    }
  ],
  recursion: [
    {
      stars: 2,
      title: L('Рекурсивна степен', 'Recursive power'),
      task: L(md`Напиши \`power(b, e)\` (e ≥ 0) **рекурсивно и бързо**: ако e е четно, \`b^e = (b^(e/2))²\`; иначе \`b · b^(e−1)\`. Без \`**\` и \`pow\`.`, md`Write \`power(b, e)\` (e ≥ 0) **recursively and fast**: if e is even, \`b^e = (b^(e/2))²\`; otherwise \`b · b^(e−1)\`. Without \`**\` or \`pow\`.`),
      hint: L('Базов случай: e == 0 → 1. half = power(b, e // 2); return half * half.', 'Base case: e == 0 → 1. half = power(b, e // 2); return half * half.'),
      starter: py`def power(b, e):
    return 1

print(power(2, 10))`,
      solution: py`def power(b, e):
    if e == 0:
        return 1
    if e % 2 == 0:
        half = power(b, e // 2)
        return half * half
    return b * power(b, e - 1)

print(power(2, 10))`,
      tests: [
        { name: 'power', code: py`assert power(2, 10) == 1024 and power(3, 0) == 1 and power(7, 13) == 7 ** 13` },
        { name: L('голям степенен показател', 'large exponent'), code: py`assert power(2, 5000) == 2 ** 5000` },
        { name: L('без ** и pow', 'no ** or pow'), code: py`import re; src = re.sub(r'#.*', '', _source); assert '**' not in src and 'pow(' not in src.replace('def power(', '').replace('power(', '')` }
      ]
    },
    {
      stars: 3,
      title: L('Всички пермутации', 'All permutations'),
      task: L(md`Напиши \`permutations(s)\` → списък от **всички** пермутации на низа \`s\` (без повторения, ако има еднакви букви), **сортиран**. Рекурсивно, без \`itertools\` (Inden, гл. 3).

\`permutations('abc')\` → \`['abc', 'acb', 'bac', 'bca', 'cab', 'cba']\``, md`Write \`permutations(s)\` → a list of **all** permutations of the string \`s\` (no duplicates when letters repeat), **sorted**. Recursively, without \`itertools\` (Inden, ch. 3).

\`permutations('abc')\` → \`['abc', 'acb', 'bac', 'bca', 'cab', 'cba']\``),
      hint: L('За всяка позиция i: първа буква s[i] + всяка пермутация на останалите s[:i] + s[i+1:]. Използвай set срещу повторения.', 'For each position i: first letter s[i] + every permutation of the rest s[:i] + s[i+1:]. Use a set against duplicates.'),
      starter: py`def permutations(s):
    return [s]

print(permutations('abc'))`,
      solution: py`def permutations(s):
    if len(s) <= 1:
        return [s]
    out = set()
    for i, ch in enumerate(s):
        for rest in permutations(s[:i] + s[i + 1:]):
            out.add(ch + rest)
    return sorted(out)

print(permutations('abc'))`,
      tests: [
        { name: 'abc', code: py`assert permutations('abc') == ['abc', 'acb', 'bac', 'bca', 'cab', 'cba']` },
        { name: L('повторения', 'repeats'), code: py`assert permutations('aab') == ['aab', 'aba', 'baa']` },
        { name: L('брой', 'count'), code: py`assert len(permutations('abcde')) == 120 and permutations('') == ['']` },
        { name: L('без itertools', 'no itertools'), code: py`assert 'itertools' not in _source` }
      ]
    }
  ],
  numbers: [
    {
      stars: 2,
      title: L('Към всяка основа', 'To any base'),
      task: L(md`Напиши \`to_base(n, base)\` (2 ≤ base ≤ 16, n ≥ 0) → низ с цифрите \`0-9A-F\`, без \`bin/hex/format\`.

\`to_base(255, 16)\` → \`'FF'\`, \`to_base(10, 2)\` → \`'1010'\``, md`Write \`to_base(n, base)\` (2 ≤ base ≤ 16, n ≥ 0) → a string using the digits \`0-9A-F\`, without \`bin/hex/format\`.

\`to_base(255, 16)\` → \`'FF'\`, \`to_base(10, 2)\` → \`'1010'\``),
      hint: L("DIGITS = '0123456789ABCDEF'; вземай остатъка n % base и дели n //= base; обърни накрая.", "DIGITS = '0123456789ABCDEF'; take the remainder n % base and divide n //= base; reverse at the end."),
      starter: py`def to_base(n, base):
    return ''

print(to_base(255, 16), to_base(10, 2))`,
      solution: py`DIGITS = '0123456789ABCDEF'

def to_base(n, base):
    if n == 0:
        return '0'
    out = ''
    while n:
        out = DIGITS[n % base] + out
        n //= base
    return out

print(to_base(255, 16), to_base(10, 2))`,
      tests: [
        { name: 'to_base', code: py`assert to_base(255, 16) == 'FF' and to_base(10, 2) == '1010' and to_base(0, 7) == '0'` },
        { name: L('обратно с int()', 'back with int()'), code: py`assert all(int(to_base(n, b), b) == n for n in range(0, 500, 7) for b in range(2, 17))` }
      ]
    },
    {
      stars: 3,
      title: L('Числа на Армстронг', 'Armstrong numbers'),
      task: L(md`Число с k цифри е **число на Армстронг**, ако е равно на сбора от цифрите си, всяка на степен k: \`153 = 1³ + 5³ + 3³\`. Напиши \`is_armstrong(n)\` и \`armstrong_upto(limit)\` → всички такива числа < limit.`, md`A k-digit number is an **Armstrong number** if it equals the sum of its digits, each raised to the power k: \`153 = 1³ + 5³ + 3³\`. Write \`is_armstrong(n)\` and \`armstrong_upto(limit)\` → all such numbers < limit.`),
      hint: L('digits = [int(c) for c in str(n)]; k = len(digits).', 'digits = [int(c) for c in str(n)]; k = len(digits).'),
      starter: py`def is_armstrong(n):
    return False

def armstrong_upto(limit):
    return []

print(armstrong_upto(10000))`,
      solution: py`def is_armstrong(n):
    digits = [int(c) for c in str(n)]
    k = len(digits)
    return n == sum(d ** k for d in digits)

def armstrong_upto(limit):
    return [n for n in range(limit) if is_armstrong(n)]

print(armstrong_upto(10000))`,
      tests: [
        { name: 'is_armstrong', code: py`assert is_armstrong(153) and is_armstrong(9474) and not is_armstrong(154)` },
        { name: 'armstrong_upto', code: py`assert armstrong_upto(10000) == [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474]` }
      ]
    }
  ],
  derivatives: [
    {
      stars: 2,
      title: L('Втора производна', 'Second derivative'),
      task: L(md`Напиши \`second_derivative(f, x, h=1e-4)\` по централната формула \`(f(x+h) − 2f(x) + f(x−h)) / h²\`. За \`f = x³\` при x = 2 трябва да е ≈ 12.`, md`Write \`second_derivative(f, x, h=1e-4)\` using the central formula \`(f(x+h) − 2f(x) + f(x−h)) / h²\`. For \`f = x³\` at x = 2 it should be ≈ 12.`),
      hint: L('Директно по формулата.', 'Straight from the formula.'),
      starter: py`def second_derivative(f, x, h=1e-4):
    return 0.0

print(second_derivative(lambda x: x ** 3, 2))`,
      solution: py`def second_derivative(f, x, h=1e-4):
    return (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2

print(second_derivative(lambda x: x ** 3, 2))`,
      tests: [
        { name: 'x³', code: py`assert abs(second_derivative(lambda x: x ** 3, 2) - 12) < 1e-3` },
        { name: 'sin', code: py`import math; assert abs(second_derivative(math.sin, 1.0) + math.sin(1.0)) < 1e-3` }
      ]
    },
    {
      stars: 3,
      title: L('Метод на Нютон', 'Newton’s method'),
      task: L(md`Използвай числена производна, за да намериш корен с метода на Нютон: \`x ← x − f(x) / f'(x)\`. Напиши \`newton(f, x0, tol=1e-12, max_iter=50)\` → корена (спри, когато \`|f(x)| < tol\`). Ако производната стане 0 → \`ValueError\`.

\`newton(lambda x: x*x - 2, 1)\` → \`1.41421356…\``, md`Use a numerical derivative to find a root with Newton’s method: \`x ← x − f(x) / f'(x)\`. Write \`newton(f, x0, tol=1e-12, max_iter=50)\` → the root (stop when \`|f(x)| < tol\`). If the derivative becomes 0 → \`ValueError\`.

\`newton(lambda x: x*x - 2, 1)\` → \`1.41421356…\``),
      hint: L("d = (f(x + h) - f(x - h)) / (2 * h) с h = 1e-6.", "d = (f(x + h) - f(x - h)) / (2 * h) with h = 1e-6."),
      starter: py`def newton(f, x0, tol=1e-12, max_iter=50):
    return x0

print(newton(lambda x: x * x - 2, 1))`,
      solution: py`def newton(f, x0, tol=1e-12, max_iter=50):
    x, h = x0, 1e-6
    for _ in range(max_iter):
        fx = f(x)
        if abs(fx) < tol:
            break
        d = (f(x + h) - f(x - h)) / (2 * h)
        if d == 0:
            raise ValueError('zero derivative')
        x = x - fx / d
    return x

print(newton(lambda x: x * x - 2, 1))`,
      tests: [
        { name: '√2', code: py`assert abs(newton(lambda x: x * x - 2, 1) - 2 ** 0.5) < 1e-9` },
        { name: 'cos x = x', code: py`import math; r = newton(lambda x: math.cos(x) - x, 1); assert abs(r - 0.7390851332151607) < 1e-9` },
        { name: "f' = 0", code: py`try:
    newton(lambda x: x * x + 1, 0); assert False, 'ValueError expected'
except ValueError:
    pass` }
      ]
    }
  ],
  integrals: [
    {
      stars: 2,
      title: L('Средна стойност на функция', 'Average value of a function'),
      task: L(md`Средната стойност на f върху [a, b] е \`1/(b − a) · ∫ f dx\`. Напиши \`average_value(f, a, b, n=1000)\` с метода на трапеците.

За \`sin\` върху [0, π] отговорът е \`2/π ≈ 0.6366\`.`, md`The average value of f on [a, b] is \`1/(b − a) · ∫ f dx\`. Write \`average_value(f, a, b, n=1000)\` using the trapezoidal rule.

For \`sin\` on [0, π] the answer is \`2/π ≈ 0.6366\`.`),
      hint: L('h = (b − a)/n; сборът е h·(f(a)/2 + f(x₁) + … + f(b)/2).', 'h = (b − a)/n; the sum is h·(f(a)/2 + f(x₁) + … + f(b)/2).'),
      starter: py`import math

def average_value(f, a, b, n=1000):
    return 0.0

print(average_value(math.sin, 0, math.pi))`,
      solution: py`import math

def average_value(f, a, b, n=1000):
    h = (b - a) / n
    s = (f(a) + f(b)) / 2 + sum(f(a + i * h) for i in range(1, n))
    return s * h / (b - a)

print(average_value(math.sin, 0, math.pi))`,
      tests: [
        { name: 'sin', code: py`assert abs(average_value(math.sin, 0, math.pi) - 2 / math.pi) < 1e-5` },
        { name: 'x²', code: py`assert abs(average_value(lambda x: x * x, 0, 3) - 3) < 1e-4` }
      ]
    },
    {
      stars: 3,
      title: L('Правилото на Симпсън', 'Simpson’s rule'),
      task: L(md`**Симпсън** приближава с параболи: \`h/3 · (f₀ + 4f₁ + 2f₂ + 4f₃ + … + 4fₙ₋₁ + fₙ)\`, n — **четно**. Напиши \`simpson(f, a, b, n)\`; за нечетно n → \`ValueError\`. За полиноми до 3-та степен е **точен**!`, md`**Simpson’s rule** approximates with parabolas: \`h/3 · (f₀ + 4f₁ + 2f₂ + 4f₃ + … + 4fₙ₋₁ + fₙ)\`, n **even**. Write \`simpson(f, a, b, n)\`; for odd n → \`ValueError\`. It is **exact** for polynomials up to degree 3!`),
      hint: L('Тегло 4 за нечетните i, 2 за четните вътрешни.', 'Weight 4 for odd i, 2 for even interior i.'),
      starter: py`def simpson(f, a, b, n):
    return 0.0

import math
print(simpson(math.sin, 0, math.pi, 10))`,
      solution: py`def simpson(f, a, b, n):
    if n % 2:
        raise ValueError('n must be even')
    h = (b - a) / n
    s = f(a) + f(b)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * f(a + i * h)
    return s * h / 3

import math
print(simpson(math.sin, 0, math.pi, 10))`,
      tests: [
        { name: 'sin', code: py`import math; assert abs(simpson(math.sin, 0, math.pi, 20) - 2) < 1e-5` },
        { name: L('точен за x³', 'exact for x³'), code: py`assert abs(simpson(lambda x: x ** 3 - 2 * x, 0, 2, 2) - 0) < 1e-12` },
        { name: L('нечетно n', 'odd n'), code: py`try:
    simpson(lambda x: x, 0, 1, 3); assert False, 'ValueError expected'
except ValueError:
    pass` }
      ]
    }
  ],
  probability: [
    {
      stars: 2,
      title: L('Рожденият ден', 'The birthday problem'),
      task: L(md`Каква е вероятността в група от n души поне двама да имат еднакъв рожден ден (365 дни, равновероятни)? Напиши \`birthday(n)\` точно чрез допълнението: \`1 − (365/365)·(364/365)·…\`. Изненадата: за 23 души е > 50%.`, md`What is the probability that in a group of n people at least two share a birthday (365 equally likely days)? Write \`birthday(n)\` exactly via the complement: \`1 − (365/365)·(364/365)·…\`. The surprise: for 23 people it’s > 50%.`),
      hint: L('p_all_different = произведение на (365 − i)/365 за i от 0 до n − 1.', 'p_all_different = product of (365 − i)/365 for i from 0 to n − 1.'),
      starter: py`def birthday(n):
    return 0.0

print(birthday(23))`,
      solution: py`def birthday(n):
    p = 1.0
    for i in range(n):
        p *= (365 - i) / 365
    return 1 - p

print(birthday(23))`,
      tests: [
        { name: '23', code: py`assert abs(birthday(23) - 0.5072972343) < 1e-9` },
        { name: L('граници', 'edges'), code: py`assert birthday(1) == 0 and birthday(366) == 1` }
      ]
    },
    {
      stars: 3,
      title: L('Симулация срещу формула', 'Simulation versus formula'),
      task: L(md`Напиши \`simulate(n_dice, target, trials, seed)\` — оценка чрез симулация (\`random.Random(seed)\`) на вероятността сборът от n_dice зара да е **точно** target. После \`exact(n_dice, target)\` — точната вероятност, като преброиш всички \`6ⁿ\` изхода (\`itertools.product\`).

\`exact(2, 7)\` → \`1/6\``, md`Write \`simulate(n_dice, target, trials, seed)\` — a simulation estimate (\`random.Random(seed)\`) of the probability that the sum of n_dice dice is **exactly** target. Then \`exact(n_dice, target)\` — the exact probability, counting all \`6ⁿ\` outcomes (\`itertools.product\`).

\`exact(2, 7)\` → \`1/6\``),
      hint: L('product(range(1, 7), repeat=n_dice) дава всички изходи.', 'product(range(1, 7), repeat=n_dice) gives every outcome.'),
      starter: py`import random
from itertools import product

def simulate(n_dice, target, trials, seed=0):
    return 0.0

def exact(n_dice, target):
    return 0.0

print(simulate(2, 7, 100_000), exact(2, 7))`,
      solution: py`import random
from itertools import product

def simulate(n_dice, target, trials, seed=0):
    rng = random.Random(seed)
    hits = sum(sum(rng.randint(1, 6) for _ in range(n_dice)) == target for _ in range(trials))
    return hits / trials

def exact(n_dice, target):
    outcomes = list(product(range(1, 7), repeat=n_dice))
    return sum(sum(o) == target for o in outcomes) / len(outcomes)

print(simulate(2, 7, 100_000), exact(2, 7))`,
      tests: [
        { name: 'exact', code: py`assert abs(exact(2, 7) - 1 / 6) < 1e-12 and abs(exact(3, 10) - 27 / 216) < 1e-12 and exact(2, 13) == 0` },
        { name: 'simulate', code: py`assert abs(simulate(3, 10, 60_000, seed=1) - 27 / 216) < 0.01` }
      ]
    }
  ],
  optimization: [
    {
      stars: 2,
      title: L('Най-добрата цена', 'The best price'),
      task: L(md`Търсенето е \`q(p) = 100 − 2p\` бройки при цена p, а себестойността е 10 на брой. Печалбата е \`(p − 10)·q(p)\`. Напиши \`best_price()\` с **градиентно спускане** по \`−печалба\` (числена производна) от p = 0 и върни цената, закръглена до 2 знака. (Аналитично: 30.)`, md`Demand is \`q(p) = 100 − 2p\` units at price p, and each unit costs 10. Profit is \`(p − 10)·q(p)\`. Write \`best_price()\` using **gradient descent** on \`−profit\` (numerical derivative) from p = 0 and return the price rounded to 2 places. (Analytically: 30.)`),
      hint: L('loss = lambda p: −profit(p); p −= lr · (loss(p+h) − loss(p−h))/(2h), lr ≈ 0.1.', 'loss = lambda p: −profit(p); p −= lr · (loss(p+h) − loss(p−h))/(2h), lr ≈ 0.1.'),
      starter: py`def profit(p):
    return (p - 10) * (100 - 2 * p)

def best_price():
    p = 0.0
    return round(p, 2)

print(best_price())`,
      solution: py`def profit(p):
    return (p - 10) * (100 - 2 * p)

def best_price():
    p, lr, h = 0.0, 0.1, 1e-5
    loss = lambda x: -profit(x)
    for _ in range(500):
        p -= lr * (loss(p + h) - loss(p - h)) / (2 * h)
    return round(p, 2)

print(best_price())`,
      tests: [
        { name: '30', code: py`assert best_price() == 30.0` }
      ]
    },
    {
      stars: 3,
      title: L('Линейна регресия със спускане', 'Linear regression by descent'),
      task: L(md`Напиши \`fit_line(xs, ys, lr=0.01, steps=5000)\` → \`(a, b)\` за правата \`y = a·x + b\`, като минимизираш средната квадратична грешка с градиентно спускане:

\`∂E/∂a = (2/n)·Σ(a·x + b − y)·x\`, \`∂E/∂b = (2/n)·Σ(a·x + b − y)\`. Започни от a = b = 0.`, md`Write \`fit_line(xs, ys, lr=0.01, steps=5000)\` → \`(a, b)\` for the line \`y = a·x + b\`, minimising the mean squared error with gradient descent:

\`∂E/∂a = (2/n)·Σ(a·x + b − y)·x\`, \`∂E/∂b = (2/n)·Σ(a·x + b − y)\`. Start from a = b = 0.`),
      hint: L('В цикъла: err = [a*x + b − y …]; ga = 2*sum(e*x)/n; gb = 2*sum(e)/n; a −= lr*ga; b −= lr*gb.', 'In the loop: err = [a*x + b − y …]; ga = 2*sum(e*x)/n; gb = 2*sum(e)/n; a −= lr*ga; b −= lr*gb.'),
      starter: py`def fit_line(xs, ys, lr=0.01, steps=5000):
    a = b = 0.0
    return a, b

xs = [0, 1, 2, 3, 4, 5]
ys = [1.1, 2.9, 5.2, 7.1, 8.8, 11.0]
print(fit_line(xs, ys))`,
      solution: py`def fit_line(xs, ys, lr=0.01, steps=5000):
    a = b = 0.0
    n = len(xs)
    for _ in range(steps):
        err = [a * x + b - y for x, y in zip(xs, ys)]
        ga = 2 * sum(e * x for e, x in zip(err, xs)) / n
        gb = 2 * sum(err) / n
        a -= lr * ga
        b -= lr * gb
    return a, b

xs = [0, 1, 2, 3, 4, 5]
ys = [1.1, 2.9, 5.2, 7.1, 8.8, 11.0]
print(fit_line(xs, ys))`,
      tests: [
        { name: L('точна права', 'exact line'), code: py`a, b = fit_line([0, 1, 2, 3], [1, 3, 5, 7]); assert abs(a - 2) < 1e-3 and abs(b - 1) < 1e-3, (a, b)` },
        { name: L('съвпада с формулата', 'matches the formula'), code: py`from statistics import linear_regression
xs = [0, 1, 2, 3, 4, 5]; ys = [1.1, 2.9, 5.2, 7.1, 8.8, 11.0]
a, b = fit_line(xs, ys); s, i = linear_regression(xs, ys); assert abs(a - s) < 1e-3 and abs(b - i) < 1e-3, (a, b, s, i)` }
      ]
    }
  ],
  linalg: [
    {
      stars: 2,
      title: L('Скаларно произведение и ъгъл', 'Dot product and angle'),
      task: L(md`Без NumPy: \`dot(u, v)\`, \`norm(v)\` и \`angle_deg(u, v)\` — ъгълът между векторите в градуси (\`cos θ = u·v / (|u||v|)\`).

\`angle_deg([1, 0], [0, 1])\` → \`90.0\``, md`Without NumPy: \`dot(u, v)\`, \`norm(v)\` and \`angle_deg(u, v)\` — the angle between the vectors in degrees (\`cos θ = u·v / (|u||v|)\`).

\`angle_deg([1, 0], [0, 1])\` → \`90.0\``),
      hint: L('math.degrees(math.acos(...)); ограничи стойността в [−1, 1] срещу грешки от закръгляне.', 'math.degrees(math.acos(...)); clamp the value to [−1, 1] against rounding errors.'),
      starter: py`import math

def dot(u, v):
    return 0

def norm(v):
    return 0

def angle_deg(u, v):
    return 0

print(angle_deg([1, 0], [0, 1]))`,
      solution: py`import math

def dot(u, v):
    return sum(a * b for a, b in zip(u, v))

def norm(v):
    return math.sqrt(dot(v, v))

def angle_deg(u, v):
    c = dot(u, v) / (norm(u) * norm(v))
    return math.degrees(math.acos(max(-1.0, min(1.0, c))))

print(angle_deg([1, 0], [0, 1]))`,
      tests: [
        { name: 'dot / norm', code: py`assert dot([1, 2, 3], [4, 5, 6]) == 32 and norm([3, 4]) == 5` },
        { name: 'angle', code: py`assert abs(angle_deg([1, 0], [0, 1]) - 90) < 1e-9 and abs(angle_deg([1, 1], [1, 0]) - 45) < 1e-9 and abs(angle_deg([2, 2], [1, 1])) < 1e-4` }
      ]
    },
    {
      stars: 3,
      title: L('Метод на Гаус', 'Gaussian elimination'),
      task: L(md`Реши система \`A·x = b\` (n×n) с **метода на Гаус** с избор на главен елемент (partial pivoting), без NumPy. Напиши \`solve(A, b)\` → списък x. Не променяй входните списъци.`, md`Solve the system \`A·x = b\` (n×n) with **Gaussian elimination** with partial pivoting, without NumPy. Write \`solve(A, b)\` → the list x. Don’t modify the input lists.`),
      hint: L('Копирай в разширена матрица M = [row + [bi] …]. За всяка колона k: избери ред с най-голямо |M[i][k]|, размени, нулирай под него. После обратно заместване.', 'Copy into an augmented matrix M = [row + [bi] …]. For each column k: pick the row with the largest |M[i][k]|, swap, eliminate below. Then back-substitute.'),
      starter: py`def solve(A, b):
    return [0] * len(b)

print(solve([[2, 1, -1], [-3, -1, 2], [-2, 1, 2]], [8, -11, -3]))`,
      solution: py`def solve(A, b):
    n = len(b)
    M = [list(map(float, row)) + [float(bi)] for row, bi in zip(A, b)]
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k]))
        if abs(M[p][k]) < 1e-12:
            raise ValueError('singular matrix')
        M[k], M[p] = M[p], M[k]
        for i in range(k + 1, n):
            f = M[i][k] / M[k][k]
            for j in range(k, n + 1):
                M[i][j] -= f * M[k][j]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j] for j in range(i + 1, n))) / M[i][i]
    return x

print(solve([[2, 1, -1], [-3, -1, 2], [-2, 1, 2]], [8, -11, -3]))`,
      tests: [
        { name: '3×3', code: py`x = solve([[2, 1, -1], [-3, -1, 2], [-2, 1, 2]], [8, -11, -3]); assert all(abs(a - e) < 1e-9 for a, e in zip(x, [2, 3, -1])), x` },
        { name: L('нужна е размяна', 'needs a swap'), code: py`x = solve([[0, 1], [1, 0]], [5, 7]); assert abs(x[0] - 7) < 1e-12 and abs(x[1] - 5) < 1e-12` },
        { name: L('входът е непроменен', 'input unchanged'), code: py`A = [[1, 2], [3, 4]]; b = [5, 6]; solve(A, b); assert A == [[1, 2], [3, 4]] and b == [5, 6]` }
      ]
    }
  ]
}
