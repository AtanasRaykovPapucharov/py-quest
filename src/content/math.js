// World 2 — Maths with Python / Математика с Python
// Sources: M. Inden "Python Challenges" (ch. 2, 3); N. McIntyre "Learn Calculus with Python" (2027);
// B. Rayfield "Applied Math with Python" (2026); free: Wikipedia, 3Blue1Brown, numpy.org
import { L, py, md } from './i18n.js'

export default {
  id: 'math',
  title: L('Планината на числата', 'Number Mountain'),
  subtitle: L('Прости числа, рекурсия, производни, интеграли, вероятности, оптимизация, матрици', 'Primes, recursion, derivatives, integrals, probability, optimisation, matrices'),
  icon: 'functions',
  emoji: '🏔️',
  color: '#ffd43b',
  unlockStars: 6,
  books: ['M. Inden — Python Challenges (2022)', 'N. McIntyre — Learn Calculus with Python (2027)', 'B. Rayfield — Applied Math with Python (2026)', '3Blue1Brown — Essence of Calculus / Linear Algebra'],
  levels: [
    // ───────────────────────────────────────────── 1
    {
      id: 'primes',
      title: L('Ловци на прости числа', 'Prime hunters'),
      emoji: '🔢',
      xp: 70,
      source: L('Inden, гл. 2 „Mathematical Problems“ (упр. 3 Perfect Numbers, упр. 4 Prime Numbers)', 'Inden, ch. 2 “Mathematical Problems” (Exercise 3 Perfect Numbers, Exercise 4 Prime Numbers)'),
      theory: L(md`
### Делимост
Операторът \`%\` е основният инструмент на теорията на числата: \`a % b == 0\` означава, че **b дели a** без остатък. Оттук: четност (\`n % 2\`), последна цифра (\`n % 10\`), делители, кратни.

**Делителите** на n са всички d, за които \`n % d == 0\`. Те идват по двойки: ако d дели n, дели го и n/d (за 36: 1·36, 2·18, 3·12, 4·9, 6·6). Затова е достатъчно да търсиш до \`√n\`.

### Прости числа
Просто е число **> 1**, което се дели **само на 1 и на себе си**: 2, 3, 5, 7, 11, 13… Числото 1 **не е** просто, а 2 е единственото четно просто число. Основната теорема на аритметиката казва, че всяко цяло число > 1 се разлага по **единствен** начин на прости множители (60 = 2·2·3·5) — затова простите числа са „атомите“ на аритметиката. Евклид е доказал още преди 2300 години, че те са **безкрайно много**. Днес големи прости числа пазят интернет: RSA шифроването разчита на това, че е лесно да умножиш две огромни прости числа, но изключително трудно да разложиш произведението.

### Проверка дали n е просто
Опитай делители d = 2, 3, 4… докато \`d * d <= n\`. Ако никой не дели n — то е просто. Това е **O(√n)** операции вместо O(n).

### Решето на Ератостен
За да намериш **всички** прости числа до N, древногръцкият учен Ератостен (≈ 240 г. пр.н.е.) измислил по-умен метод:
1. Запиши всички числа от 2 до N като „кандидати“ (списък с \`True\`).
2. Вземи най-малкия незадраскан — 2 — той е прост. Задраскай всичките му кратни: 4, 6, 8…
3. Следващият незадраскан (3) е прост; задраскай 9, 12, 15… Започваш от \`i*i\`, защото по-малките кратни вече са задраскани.
4. Спри, когато \`i * i > N\`. Всички останали са прости.

Решетото прави около **N · log log N** операции — почти линейно, затова за милиони числа е мигновено.

### Перфектни числа
Число е **перфектно**, ако е равно на сбора от делителите си без самото него: 6 = 1+2+3, 28 = 1+2+4+7+14. Следващите са 496 и 8128. Всички известни перфектни числа са четни — дали съществува нечетно, е нерешена задача от над 2000 години!

### Научи повече
- [Решето на Ератостен (Wikipedia)](https://en.wikipedia.org/wiki/Sieve_of_Eratosthenes)
- [Перфектно число (Wikipedia)](https://en.wikipedia.org/wiki/Perfect_number)
- [Project Euler — задачи по програмиране и математика](https://projecteuler.net/)
`, md`
### Divisibility
The \`%\` operator is the main tool of number theory: \`a % b == 0\` means **b divides a** with no remainder. From there: parity (\`n % 2\`), the last digit (\`n % 10\`), divisors, multiples.

The **divisors** of n are all d for which \`n % d == 0\`. They come in pairs: if d divides n, so does n/d (for 36: 1·36, 2·18, 3·12, 4·9, 6·6). So it is enough to search up to \`√n\`.

### Prime numbers
A prime is a number **> 1** divisible **only by 1 and itself**: 2, 3, 5, 7, 11, 13… The number 1 is **not** prime, and 2 is the only even prime. The fundamental theorem of arithmetic says every whole number > 1 splits into prime factors in **exactly one** way (60 = 2·2·3·5) — primes are the “atoms” of arithmetic. Euclid proved over 2,300 years ago that there are **infinitely many**. Today large primes protect the internet: RSA encryption relies on the fact that multiplying two huge primes is easy, but factoring the product back is extremely hard.

### Testing whether n is prime
Try divisors d = 2, 3, 4… while \`d * d <= n\`. If none divides n, it is prime. That is **O(√n)** steps instead of O(n).

### The Sieve of Eratosthenes
To find **all** primes up to N, the Greek scholar Eratosthenes (≈ 240 BC) devised a smarter method:
1. Write down all numbers from 2 to N as “candidates” (a list of \`True\`).
2. Take the smallest one not crossed out — 2 — it is prime. Cross out all its multiples: 4, 6, 8…
3. The next survivor (3) is prime; cross out 9, 12, 15… You start at \`i*i\` because smaller multiples are already crossed out.
4. Stop when \`i * i > N\`. Everything left is prime.

The sieve takes about **N · log log N** steps — almost linear, so millions of numbers are instant.

### Perfect numbers
A number is **perfect** if it equals the sum of its divisors excluding itself: 6 = 1+2+3, 28 = 1+2+4+7+14. The next are 496 and 8128. Every known perfect number is even — whether an odd one exists has been an open problem for over 2,000 years!

### Learn more
- [Sieve of Eratosthenes (Wikipedia)](https://en.wikipedia.org/wiki/Sieve_of_Eratosthenes)
- [Perfect number (Wikipedia)](https://en.wikipedia.org/wiki/Perfect_number)
- [Project Euler — maths + programming puzzles](https://projecteuler.net/)
`),
      example: {
        code: L(py`def divisors(n):
    return [d for d in range(1, n) if n % d == 0]

for n in range(2, 500):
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

print([n for n in range(50) if is_prime(n)])

def factorize(n):
    factors, d = [], 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d)
            n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors

print('360 =', ' · '.join(map(str, factorize(360))))`, py`def divisors(n):
    return [d for d in range(1, n) if n % d == 0]

for n in range(2, 500):
    if sum(divisors(n)) == n:
        print(n, 'is perfect:', divisors(n))

def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

print([n for n in range(50) if is_prime(n)])

def factorize(n):
    factors, d = [], 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d)
            n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors

print('360 =', ' · '.join(map(str, factorize(360))))`)
      },
      quiz: [
        { q: L('Кое от тези е просто число?', 'Which of these is prime?'), options: ['21', '27', '29', '33'], answer: 2, explain: L('29 се дели само на 1 и 29. 21=3·7, 27=3·9, 33=3·11.', '29 is divisible only by 1 and 29. 21=3·7, 27=3·9, 33=3·11.') },
        { q: L('До кое число е достатъчно да търсим делител на n?', 'Up to which number is it enough to search for a divisor of n?'), options: ['n/2', '√n', 'n-1', 'log n'], answer: 1, explain: L('Ако n = a·b и a ≤ b, то a ≤ √n.', 'If n = a·b with a ≤ b, then a ≤ √n.') },
        { q: L('Кое е перфектно число?', 'Which is a perfect number?'), options: ['12', '28', '30', '16'], answer: 1, explain: '28 = 1 + 2 + 4 + 7 + 14.' },
        { q: L('Просто ли е числото 1?', 'Is 1 a prime number?'), options: [L('Да', 'Yes'), L('Не', 'No'), L('Зависи', 'It depends'), L('Само в Python', 'Only in Python')], answer: 1, explain: L('Простите числа са по-големи от 1 по дефиниция — иначе разлагането на множители нямаше да е единствено.', 'Primes are greater than 1 by definition — otherwise prime factorisation would not be unique.') }
      ],
      challenge: {
        task: L(md`Реализирай **решетото на Ератостен**: \`calc_primes_up_to(n)\` връща списък с всички прости числа ≤ n (Inden, упр. 4).

\`calc_primes_up_to(20)\` → \`[2, 3, 5, 7, 11, 13, 17, 19]\``, md`Implement the **Sieve of Eratosthenes**: \`calc_primes_up_to(n)\` returns a list of all primes ≤ n (Inden, Exercise 4).

\`calc_primes_up_to(20)\` → \`[2, 3, 5, 7, 11, 13, 17, 19]\``),
        starter: L(py`def calc_primes_up_to(n):
    is_prime = [True] * (n + 1)
    # 0 и 1 не са прости; задраскай кратните
    return []

print(calc_primes_up_to(20))`, py`def calc_primes_up_to(n):
    is_prime = [True] * (n + 1)
    # 0 and 1 are not prime; cross out the multiples
    return []

print(calc_primes_up_to(20))`),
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
        hints: [L('Вложен цикл: for j in range(i * i, n + 1, i): is_prime[j] = False', 'Nested loop: for j in range(i * i, n + 1, i): is_prime[j] = False'), L('Накрая: [k for k in range(n + 1) if is_prime[k]] — и не забравяй случая n < 2.', 'Finally: [k for k in range(n + 1) if is_prime[k]] — and handle n < 2.')],
        tests: [
          { name: L('до 20', 'up to 20'), code: L(py`r = calc_primes_up_to(20); assert r == [2, 3, 5, 7, 11, 13, 17, 19], f'получих {r}'`, py`r = calc_primes_up_to(20); assert r == [2, 3, 5, 7, 11, 13, 17, 19], f'got {r}'`) },
          { name: L('до 2', 'up to 2'), code: py`assert calc_primes_up_to(2) == [2]` },
          { name: L('до 1', 'up to 1'), code: py`assert calc_primes_up_to(1) == []` },
          { name: L('брой до 1000', 'count up to 1000'), code: L(py`assert len(calc_primes_up_to(1000)) == 168, 'под 1000 има 168 прости числа'`, py`assert len(calc_primes_up_to(1000)) == 168, 'there are 168 primes below 1000'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 2
    {
      id: 'recursion',
      title: L('Рекурсивната кула', 'The recursive tower'),
      emoji: '🌀',
      xp: 80,
      source: L('Inden, гл. 3 „Recursion“ (упр. 1 Fibonacci, упр. 2 Process Digits, упр. 3 GCD)', 'Inden, ch. 3 “Recursion” (Exercise 1 Fibonacci, Exercise 2 Process Digits, Exercise 3 GCD)'),
      theory: L(md`
**Рекурсивна** е функция, която **извиква сама себе си** с по-малка версия на същата задача. Много математически дефиниции са естествено рекурсивни:

~~~
n! = n · (n-1)!          0! = 1
fib(n) = fib(n-1) + fib(n-2),   fib(1) = fib(2) = 1
~~~

### Двете задължителни части
1. **Базов случай** — най-простата версия, която се решава директно (например \`n <= 1\`). Без него рекурсията никога не спира и Python хвърля \`RecursionError\` (лимитът по подразбиране е около 1000 вложени извиквания).
2. **Рекурсивна стъпка** — свежда задачата към **по-малка**, която със сигурност води към базовия случай.

### Как работи „отвътре“
Всяко извикване получава своя рамка в **стека на извикванията** със собствени локални променливи. \`factorial(3)\` чака \`factorial(2)\`, който чака \`factorial(1)\` — после резултатите се „развиват“ обратно: 1 → 2·1 → 3·2.

### Алгоритъмът на Евклид (≈ 300 г. пр.н.е.)
Най-големият общ делител (НОД) на a и b не се променя, ако заменим a с остатъка \`a % b\`:
~~~
gcd(a, 0) = a
gcd(a, b) = gcd(b, a % b)
~~~
\`gcd(48, 18)\` → \`gcd(18, 12)\` → \`gcd(12, 6)\` → \`gcd(6, 0)\` = **6**. Методът е изключително бърз — броят стъпки расте само логаритмично. В Python има и готов \`math.gcd\`.

### Работа с цифри
Последната цифра на n е \`n % 10\`, а числото без нея — \`n // 10\`. Така сборът от цифрите е: „последната цифра + сборът от цифрите на останалото“.

### Капанът на Фибоначи и мемоизацията
Наивният \`fib(n)\` изчислява едни и същи стойности отново и отново — \`fib(40)\` прави над **200 милиона** извиквания. **Мемоизацията** запомня вече изчислените резултати; в Python е един ред: декораторът \`@functools.lru_cache\`. Тогава \`fib(80)\` е мигновено.

### Рекурсия или цикъл?
Всяка рекурсия може да се напише с цикъл (и обратно). Рекурсията е по-ясна за естествено рекурсивни структури — дървета, вложени списъци, „раздели и владей“ (бързо сортиране, кулите на Ханой). Цикълът е по-икономичен откъм памет.

### Научи повече
- [Алгоритъм на Евклид (Wikipedia)](https://en.wikipedia.org/wiki/Euclidean_algorithm)
- [functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache)
`, md`
A **recursive** function **calls itself** with a smaller version of the same problem. Many mathematical definitions are naturally recursive:

~~~
n! = n · (n-1)!          0! = 1
fib(n) = fib(n-1) + fib(n-2),   fib(1) = fib(2) = 1
~~~

### The two mandatory parts
1. **Base case** — the simplest version, solved directly (e.g. \`n <= 1\`). Without it the recursion never stops and Python raises \`RecursionError\` (the default limit is about 1,000 nested calls).
2. **Recursive step** — reduces the problem to a **smaller** one that is guaranteed to reach the base case.

### How it works inside
Each call gets its own frame on the **call stack** with its own local variables. \`factorial(3)\` waits for \`factorial(2)\`, which waits for \`factorial(1)\` — then the results “unwind”: 1 → 2·1 → 3·2.

### Euclid’s algorithm (≈ 300 BC)
The greatest common divisor (GCD) of a and b does not change if a is replaced by the remainder \`a % b\`:
~~~
gcd(a, 0) = a
gcd(a, b) = gcd(b, a % b)
~~~
\`gcd(48, 18)\` → \`gcd(18, 12)\` → \`gcd(12, 6)\` → \`gcd(6, 0)\` = **6**. It is extremely fast — the number of steps grows only logarithmically. Python also ships \`math.gcd\`.

### Working with digits
The last digit of n is \`n % 10\` and the number without it is \`n // 10\`. So the digit sum is “the last digit + the digit sum of the rest”.

### The Fibonacci trap and memoisation
Naive \`fib(n)\` computes the same values over and over — \`fib(40)\` makes over **200 million** calls. **Memoisation** remembers results already computed; in Python it is one line: the \`@functools.lru_cache\` decorator. Then \`fib(80)\` is instant.

### Recursion or a loop?
Any recursion can be rewritten as a loop (and vice versa). Recursion is clearer for naturally recursive structures — trees, nested lists, “divide and conquer” (quicksort, Towers of Hanoi). Loops are more memory-efficient.

### Learn more
- [Euclidean algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Euclidean_algorithm)
- [functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache)
`),
      example: {
        code: L(py`from functools import lru_cache

def factorial(n):
    if n <= 1:          # базов случай
        return 1
    return n * factorial(n - 1)

calls = 0
def slow_fib(n):
    global calls
    calls += 1
    return 1 if n <= 2 else slow_fib(n - 1) + slow_fib(n - 2)

@lru_cache(maxsize=None)
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

print('10! =', factorial(10))
print('slow_fib(25) =', slow_fib(25), 'с', calls, 'извиквания')
print('fib(80) =', fib(80), '(мемоизиран — мигновено)')

def count_down(n):
    if n == 0:
        print('Старт! 🚀')
        return
    print(n)
    count_down(n - 1)

count_down(3)`, py`from functools import lru_cache

def factorial(n):
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)

calls = 0
def slow_fib(n):
    global calls
    calls += 1
    return 1 if n <= 2 else slow_fib(n - 1) + slow_fib(n - 2)

@lru_cache(maxsize=None)
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

print('10! =', factorial(10))
print('slow_fib(25) =', slow_fib(25), 'with', calls, 'calls')
print('fib(80) =', fib(80), '(memoised — instant)')

def count_down(n):
    if n == 0:
        print('Lift-off! 🚀')
        return
    print(n)
    count_down(n - 1)

count_down(3)`)
      },
      quiz: [
        { q: L('Какво се случва, ако рекурсивна функция няма базов случай?', 'What happens if a recursive function has no base case?'), options: [L('Връща 0', 'It returns 0'), 'RecursionError', L('Безкраен цикъл без грешка', 'An endless loop with no error'), 'SyntaxError'], answer: 1, explain: L('Стекът от извиквания се препълва → RecursionError.', 'The call stack overflows → RecursionError.') },
        { q: L('Колко е gcd(48, 18)?', 'What is gcd(48, 18)?'), options: ['3', '6', '9', '18'], answer: 1, explain: L('48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0 → 6.', '48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0 → 6.') },
        { q: L('Защо наивният рекурсивен fib(40) е бавен?', 'Why is naive recursive fib(40) slow?'), options: [L('Python е бавен', 'Python is slow'), L('Изчислява едни и същи стойности многократно', 'It recomputes the same values many times'), L('Числата са големи', 'The numbers are big'), L('Липсва return', 'A return is missing')], answer: 1, explain: L('Броят извиквания расте експоненциално. Мемоизацията го решава.', 'The number of calls grows exponentially. Memoisation fixes it.') },
        { q: L('Какво дава 1234 // 10 ?', 'What does 1234 // 10 give?'), options: ['4', '123', '123.4', '12340'], answer: 1, explain: L('// 10 маха последната цифра.', '// 10 drops the last digit.') }
      ],
      challenge: {
        task: L(md`Напиши **рекурсивно** (без цикли!):

1. \`gcd(a, b)\` — НОД по алгоритъма на Евклид
2. \`digit_sum(n)\` — сбор на цифрите на неотрицателно число: \`digit_sum(1234)\` → \`10\`

💡 Последната цифра е \`n % 10\`, а останалото число — \`n // 10\`.`, md`Write **recursively** (no loops!):

1. \`gcd(a, b)\` — the GCD by Euclid’s algorithm
2. \`digit_sum(n)\` — the digit sum of a non-negative number: \`digit_sum(1234)\` → \`10\`

💡 The last digit is \`n % 10\` and the rest of the number is \`n // 10\`.`),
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
        hints: [L('gcd: ако b == 0 върни a, иначе върни gcd(b, a % b).', 'gcd: if b == 0 return a, otherwise return gcd(b, a % b).'), L('digit_sum: базов случай n < 10.', 'digit_sum: base case n < 10.')],
        tests: [
          { name: 'gcd(48, 18)', code: py`assert gcd(48, 18) == 6` },
          { name: 'gcd(17, 5)', code: py`assert gcd(17, 5) == 1` },
          { name: 'digit_sum(1234)', code: py`assert digit_sum(1234) == 10` },
          { name: 'digit_sum(0)', code: py`assert digit_sum(0) == 0` },
          { name: L('без цикли', 'no loops'), code: L(py`assert 'for ' not in _source and 'while ' not in _source, 'реши задачата с рекурсия, без for/while'`, py`assert 'for ' not in _source and 'while ' not in _source, 'solve it with recursion, no for/while'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 3
    {
      id: 'numbers',
      title: L('Бройни системи и римски числа', 'Number systems and Roman numerals'),
      emoji: '🏛️',
      xp: 80,
      source: L('Inden, гл. 2 (упр. 7 Roman Numbers), гл. 3 (упр. 7 Conversions); McGrath, гл. 2 „Manipulating bits“', 'Inden, ch. 2 (Exercise 7 Roman Numbers), ch. 3 (Exercise 7 Conversions); McGrath, ch. 2 “Manipulating bits”'),
      theory: L(md`
### Позиционни бройни системи
В десетичната система всяка позиция е степен на 10: 352 = 3·100 + 5·10 + 2·1. Същата идея работи с **всяка основа**:

| Система | Основа | Цифри | Пример за 50 |
|---|---|---|---|
| двоична | 2 | 0 1 | \`110010\` |
| осмична | 8 | 0–7 | \`62\` |
| десетична | 10 | 0–9 | \`50\` |
| шестнадесетична | 16 | 0–9, A–F | \`32\` |

Компютрите използват **двоична** система, защото транзисторът има две стабилни състояния. \`110010\` = 32 + 16 + 2 = **50**. Шестнадесетичната е удобен „съкратен запис“ на двоичната (1 цифра = 4 бита) — затова цветовете в уеб са \`#FFD43B\`.

### В Python
- \`bin(50)\` → \`'0b110010'\`, \`oct(50)\` → \`'0o62'\`, \`hex(255)\` → \`'0xff'\`
- обратно: \`int('110010', 2)\` → 50, \`int('ff', 16)\` → 255
- литерали направо в кода: \`0b1010\`, \`0o17\`, \`0xff\`
- \`f'{50:08b}'\` → \`'00110010'\` (8 бита с водещи нули)

### Превръщане на ръка
Дели на основата и записвай **остатъците отзад напред**: 50 → 0 (25) → 1 (12) → 0 (6) → 0 (3) → 1 (1) → 1 (0) ⇒ \`110010\`. Задачата е естествено рекурсивна: двоичният запис на n е „двоичният запис на n // 2“ + „последната цифра n % 2“.

### Побитови оператори
\`&\` (И), \`|\` (ИЛИ), \`^\` (XOR), \`~\` (обръщане), \`<<\` (изместване наляво = умножение по 2ⁿ), \`>>\` (надясно = целочислено деление на 2ⁿ). Използват се за флагове, права за достъп, графика и криптография.

### Римски числа
Непозиционна система със символите **I=1, V=5, X=10, L=50, C=100, D=500, M=1000**. Правила:
- Символите се събират от голям към малък: XVI = 10 + 5 + 1 = 16.
- **Изваждане**: по-малък символ **пред** по-голям се изважда, но само в шест комбинации — IV (4), IX (9), XL (40), XC (90), CD (400), CM (900).
- Един символ се повтаря най-много 3 пъти, затова стандартният обхват е 1–3999. Нула няма.

### Алчен алгоритъм
За превод към римски: подреди стойностите **заедно с шестте изваждащи комбинации** от голяма към малка (1000, 900, 500, 400, … 4, 1). Докато числото е ≥ текущата стойност — добави символа и извади стойността. „Алчен“ значи, че на всяка стъпка взимаш най-голямото възможно — и тук това винаги дава правилен отговор.

### Научи повече
- [Римски цифри (Wikipedia)](https://en.wikipedia.org/wiki/Roman_numerals)
- [Двоична бройна система (Wikipedia)](https://en.wikipedia.org/wiki/Binary_number)
`, md`
### Positional number systems
In decimal every position is a power of 10: 352 = 3·100 + 5·10 + 2·1. The same idea works with **any base**:

| System | Base | Digits | 50 written as |
|---|---|---|---|
| binary | 2 | 0 1 | \`110010\` |
| octal | 8 | 0–7 | \`62\` |
| decimal | 10 | 0–9 | \`50\` |
| hexadecimal | 16 | 0–9, A–F | \`32\` |

Computers use **binary** because a transistor has two stable states. \`110010\` = 32 + 16 + 2 = **50**. Hexadecimal is a handy “shorthand” for binary (1 digit = 4 bits) — that’s why web colours look like \`#FFD43B\`.

### In Python
- \`bin(50)\` → \`'0b110010'\`, \`oct(50)\` → \`'0o62'\`, \`hex(255)\` → \`'0xff'\`
- back again: \`int('110010', 2)\` → 50, \`int('ff', 16)\` → 255
- literals in code: \`0b1010\`, \`0o17\`, \`0xff\`
- \`f'{50:08b}'\` → \`'00110010'\` (8 bits with leading zeros)

### Converting by hand
Divide by the base and write the **remainders in reverse**: 50 → 0 (25) → 1 (12) → 0 (6) → 0 (3) → 1 (1) → 1 (0) ⇒ \`110010\`. The task is naturally recursive: the binary form of n is “the binary form of n // 2” + “the last digit n % 2”.

### Bitwise operators
\`&\` (AND), \`|\` (OR), \`^\` (XOR), \`~\` (invert), \`<<\` (shift left = multiply by 2ⁿ), \`>>\` (shift right = floor-divide by 2ⁿ). They are used for flags, permissions, graphics and cryptography.

### Roman numerals
A non-positional system with the symbols **I=1, V=5, X=10, L=50, C=100, D=500, M=1000**. Rules:
- Symbols are added from large to small: XVI = 10 + 5 + 1 = 16.
- **Subtraction**: a smaller symbol **before** a larger one is subtracted, but only in six pairs — IV (4), IX (9), XL (40), XC (90), CD (400), CM (900).
- A symbol repeats at most 3 times, so the standard range is 1–3999. There is no zero.

### The greedy algorithm
To convert to Roman: list the values **including the six subtractive pairs** from large to small (1000, 900, 500, 400, … 4, 1). While the number is ≥ the current value, append the symbol and subtract the value. “Greedy” means you always take the largest possible piece — and here that always gives the right answer.

### Learn more
- [Roman numerals (Wikipedia)](https://en.wikipedia.org/wiki/Roman_numerals)
- [Binary number (Wikipedia)](https://en.wikipedia.org/wiki/Binary_number)
`),
      example: {
        code: L(py`n = 50
print(bin(n), oct(n), hex(n))
print(int('110010', 2), int('ff', 16))
print(f'{n:08b}', f'{255:x}', f'{255:X}')

def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)   # рекурсивно

for k in [5, 8, 50, 255]:
    print(k, '→', to_binary(k))

print('Изместване:', 1 << 3, 64 >> 2)
READ, WRITE, EXEC = 0b100, 0b010, 0b001
perms = READ | WRITE
print('Може ли да пише?', bool(perms & WRITE), ' да изпълнява?', bool(perms & EXEC))`, py`n = 50
print(bin(n), oct(n), hex(n))
print(int('110010', 2), int('ff', 16))
print(f'{n:08b}', f'{255:x}', f'{255:X}')

def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)   # recursive

for k in [5, 8, 50, 255]:
    print(k, '→', to_binary(k))

print('Shifts:', 1 << 3, 64 >> 2)
READ, WRITE, EXEC = 0b100, 0b010, 0b001
perms = READ | WRITE
print('Can write?', bool(perms & WRITE), ' can execute?', bool(perms & EXEC))`)
      },
      quiz: [
        { q: L('Колко е двоичното 1011 в десетична система?', 'What is binary 1011 in decimal?'), options: ['9', '10', '11', '13'], answer: 2, explain: L('8 + 0 + 2 + 1 = 11.', '8 + 0 + 2 + 1 = 11.') },
        { q: L('Как се пише 40 с римски цифри?', 'How is 40 written in Roman numerals?'), options: ['XXXX', 'XL', 'LX', 'IL'], answer: 1, explain: L('X преди L изважда 10 от 50.', 'X before L subtracts 10 from 50.') },
        { q: L('Колко е 1 << 4?', 'What is 1 << 4?'), options: ['4', '5', '8', '16'], answer: 3, explain: L('Изместване наляво с 4 позиции = умножение по 2⁴.', 'Shifting left by 4 = multiplying by 2⁴.') },
        { q: L("Какво връща int('ff', 16)?", "What does int('ff', 16) return?"), options: ['15', '255', '256', "'ff'"], answer: 1, explain: L('f = 15 → 15·16 + 15 = 255.', 'f = 15 → 15·16 + 15 = 255.') }
      ],
      challenge: {
        task: L(md`Напиши \`to_roman(n)\` за числа от 1 до 3999 (Inden, упр. 7).

\`to_roman(1994)\` → \`'MCMXCIV'\`, \`to_roman(2026)\` → \`'MMXXVI'\``, md`Write \`to_roman(n)\` for numbers from 1 to 3999 (Inden, Exercise 7).

\`to_roman(1994)\` → \`'MCMXCIV'\`, \`to_roman(2026)\` → \`'MMXXVI'\``),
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
        hints: [L('Обходи двата списъка заедно със zip(values, symbols).', 'Walk both lists together with zip(values, symbols).'), L('Докато n >= v: добави символа и извади v.', 'While n >= v: append the symbol and subtract v.')],
        tests: [
          { name: '1994', code: L(py`r = to_roman(1994); assert r == 'MCMXCIV', f'получих {r!r}'`, py`r = to_roman(1994); assert r == 'MCMXCIV', f'got {r!r}'`) },
          { name: '2026', code: py`assert to_roman(2026) == 'MMXXVI'` },
          { name: L('4 и 9', '4 and 9'), code: py`assert to_roman(4) == 'IV' and to_roman(9) == 'IX'` },
          { name: '3999', code: py`assert to_roman(3999) == 'MMMCMXCIX'` }
        ]
      }
    },
    // ───────────────────────────────────────────── 4
    {
      id: 'derivatives',
      title: L('Граници и производни', 'Limits and derivatives'),
      emoji: '📈',
      xp: 90,
      source: L('McIntyre, гл. 1 (Estimating Limits — The Compound Interest Formula) и гл. 3 „Functions and Derivatives“', 'McIntyre, ch. 1 (Estimating Limits — The Compound Interest Formula) and ch. 3 “Functions and Derivatives”'),
      theory: L(md`
Математическият анализ изучава **промяната**. Двете му централни идеи — производна и интеграл — стоят зад физиката, инженерството, икономиката и машинното обучение.

### Граница
Границата описва към какво **клони** един израз, когато променливата се доближава до някаква стойност — без непременно да я достига. McIntyre започва със **сложната лихва**: ако 1 лев расте със 100% годишно, олихвявано n пъти в годината, накрая имаш \`(1 + 1/n) ** n\`. При n = 1 това е 2, при n = 12 — 2.613, при n = 1 000 000 — 2.71828… Границата е числото **e ≈ 2.718281828** — основата на естествения логаритъм.

Класически пример: \`sin(x)/x\` при x → 0. В нулата изразът не е дефиниран (0/0), но стойностите наближават **1**.

### Производна — скорост на промяна
Средната скорост между x и x + h е наклонът на **секущата**:
~~~
(f(x + h) - f(x)) / h          ← диференчно частно
~~~
**Производната** f'(x) е границата на това частно при h → 0 — наклонът на **допирателната** в точката. Ако f е позиция във времето, f' е скорост, а f'' — ускорение.

### Правила, които си струва да помниш
| f(x) | f'(x) |
|---|---|
| константа c | 0 |
| xⁿ | n·xⁿ⁻¹ |
| eˣ | eˣ |
| sin x | cos x |
| cos x | −sin x |
| ln x | 1/x |

Плюс: \`(f + g)' = f' + g'\`, \`(c·f)' = c·f'\`, правило за произведение и **верижно правило** \`(f(g(x)))' = f'(g(x))·g'(x)\`.

### Числено диференциране
Компютърът не може да вземе истинска граница, но може да използва малко h:
- **права разлика** \`(f(x+h) − f(x)) / h\` — грешка пропорционална на h
- **централна разлика** \`(f(x+h) − f(x−h)) / (2h)\` — грешка пропорционална на **h²**, т.е. много по-точна при същото h

### Защо не h = 10⁻¹⁵?
Числата с плаваща запетая имат около 16 значещи цифри. Когато h е прекалено малко, \`f(x+h)\` и \`f(x)\` са почти равни и изваждането им губи почти всички цифри (**катастрофално съкращаване**). Най-добрата точност е при средно h — около 10⁻⁵ за централната разлика.

### Научи повече
- [3Blue1Brown — Essence of Calculus (видео поредица)](https://www.3blue1brown.com/topics/calculus)
- [Khan Academy — Calculus 1](https://www.khanacademy.org/math/calculus-1)
- [Числено диференциране (Wikipedia)](https://en.wikipedia.org/wiki/Numerical_differentiation)
`, md`
Calculus is the study of **change**. Its two central ideas — the derivative and the integral — sit behind physics, engineering, economics and machine learning.

### Limits
A limit describes what an expression **approaches** as a variable gets close to some value — without necessarily reaching it. McIntyre starts with **compound interest**: if 1 dollar grows at 100% a year, compounded n times a year, you end with \`(1 + 1/n) ** n\`. For n = 1 that is 2, for n = 12 it is 2.613, for n = 1,000,000 it is 2.71828… The limit is the number **e ≈ 2.718281828** — the base of the natural logarithm.

A classic example: \`sin(x)/x\` as x → 0. At zero the expression is undefined (0/0), but its values approach **1**.

### The derivative — rate of change
The average rate between x and x + h is the slope of the **secant**:
~~~
(f(x + h) - f(x)) / h          ← difference quotient
~~~
The **derivative** f'(x) is the limit of this quotient as h → 0 — the slope of the **tangent** at that point. If f is position over time, f' is velocity and f'' is acceleration.

### Rules worth remembering
| f(x) | f'(x) |
|---|---|
| constant c | 0 |
| xⁿ | n·xⁿ⁻¹ |
| eˣ | eˣ |
| sin x | cos x |
| cos x | −sin x |
| ln x | 1/x |

Plus: \`(f + g)' = f' + g'\`, \`(c·f)' = c·f'\`, the product rule and the **chain rule** \`(f(g(x)))' = f'(g(x))·g'(x)\`.

### Numerical differentiation
A computer cannot take a true limit, but it can use a small h:
- **forward difference** \`(f(x+h) − f(x)) / h\` — error proportional to h
- **central difference** \`(f(x+h) − f(x−h)) / (2h)\` — error proportional to **h²**, i.e. far more accurate for the same h

### Why not h = 10⁻¹⁵?
Floating-point numbers carry about 16 significant digits. When h is too small, \`f(x+h)\` and \`f(x)\` are nearly equal and subtracting them loses almost every digit (**catastrophic cancellation**). The best accuracy comes from a moderate h — around 10⁻⁵ for the central difference.

### Learn more
- [3Blue1Brown — Essence of Calculus (video series)](https://www.3blue1brown.com/topics/calculus)
- [Khan Academy — Calculus 1](https://www.khanacademy.org/math/calculus-1)
- [Numerical differentiation (Wikipedia)](https://en.wikipedia.org/wiki/Numerical_differentiation)
`),
      example: {
        code: L(py`import math

print('Граница → e')
for n in [1, 12, 365, 10_000, 1_000_000]:
    print(f'n={n:>9}: {(1 + 1/n) ** n:.8f}')
print('math.e  =', math.e)

def forward(f, x, h):
    return (f(x + h) - f(x)) / h

def central(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)

f = math.sin   # f'(1) = cos(1)
for h in [1e-1, 1e-3, 1e-5, 1e-8, 1e-12]:
    print(f'h={h:.0e}: грешка права={abs(forward(f, 1, h) - math.cos(1)):.1e}  централна={abs(central(f, 1, h) - math.cos(1)):.1e}')

import matplotlib.pyplot as plt
xs = [i / 10 for i in range(-30, 61)]
plt.plot(xs, [x**2 for x in xs], label='f(x) = x²')
plt.plot(xs, [6*(x-3) + 9 for x in xs], '--', label='допирателна в x = 3 (наклон 6)')
plt.scatter([3], [9], zorder=3)
plt.legend(); plt.grid(True); plt.title('Производната е наклонът на допирателната')
plt.show()`, py`import math

print('Limit → e')
for n in [1, 12, 365, 10_000, 1_000_000]:
    print(f'n={n:>9}: {(1 + 1/n) ** n:.8f}')
print('math.e  =', math.e)

def forward(f, x, h):
    return (f(x + h) - f(x)) / h

def central(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)

f = math.sin   # f'(1) = cos(1)
for h in [1e-1, 1e-3, 1e-5, 1e-8, 1e-12]:
    print(f'h={h:.0e}: error forward={abs(forward(f, 1, h) - math.cos(1)):.1e}  central={abs(central(f, 1, h) - math.cos(1)):.1e}')

import matplotlib.pyplot as plt
xs = [i / 10 for i in range(-30, 61)]
plt.plot(xs, [x**2 for x in xs], label='f(x) = x²')
plt.plot(xs, [6*(x-3) + 9 for x in xs], '--', label='tangent at x = 3 (slope 6)')
plt.scatter([3], [9], zorder=3)
plt.legend(); plt.grid(True); plt.title('The derivative is the slope of the tangent')
plt.show()`)
      },
      quiz: [
        { q: L('Към какво клони (1 + 1/n)ⁿ при n → ∞?', 'What does (1 + 1/n)ⁿ approach as n → ∞?'), options: ['1', '2', 'e ≈ 2.718', '∞'], answer: 2, explain: L('Това е класическата граница, която дефинира e.', 'This is the classic limit that defines e.') },
        { q: L('Колко е производната на x² в x = 3?', 'What is the derivative of x² at x = 3?'), options: ['3', '6', '9', '2'], answer: 1, explain: L("(x²)' = 2x → 2·3 = 6.", "(x²)' = 2x → 2·3 = 6.") },
        { q: L('Защо h = 1e-15 може да даде лош резултат?', 'Why can h = 1e-15 give a bad result?'), options: [L('Делим на нула', 'We divide by zero'), L('Грешки от закръгляне при float (катастрофално съкращаване)', 'Floating-point rounding (catastrophic cancellation)'), L('Python не поддържа малки числа', 'Python cannot handle small numbers'), L('Функцията не е непрекъсната', 'The function is not continuous')], answer: 1, explain: L('Изваждането на почти равни числа губи точност.', 'Subtracting nearly equal numbers loses precision.') },
        { q: L('Коя формула е по-точна при едно и също h?', 'Which formula is more accurate for the same h?'), options: [L('права разлика', 'forward difference'), L('централна разлика', 'central difference'), L('еднакви са', 'they are the same'), L('зависи от езика', 'depends on the language')], answer: 1, explain: L('Грешката на централната разлика е ~h², на правата ~h.', 'The central difference error is ~h², the forward one ~h.') }
      ],
      challenge: {
        task: L(md`Напиши \`derivative(f, x, h=1e-5)\`, която пресмята производната чрез **централна разлика**.

После я използвай: \`derivative(math.sin, 0)\` трябва да е ≈ \`1\` (защото cos 0 = 1).`, md`Write \`derivative(f, x, h=1e-5)\` that computes the derivative with a **central difference**.

Then use it: \`derivative(math.sin, 0)\` should be ≈ \`1\` (because cos 0 = 1).`),
        starter: L(py`import math

def derivative(f, x, h=1e-5):
    return 0

print(derivative(math.sin, 0))
print(derivative(lambda x: x ** 3, 2))   # очаквано ≈ 12`, py`import math

def derivative(f, x, h=1e-5):
    return 0

print(derivative(math.sin, 0))
print(derivative(lambda x: x ** 3, 2))   # expected ≈ 12`),
        solution: py`import math

def derivative(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

print(derivative(math.sin, 0))
print(derivative(lambda x: x ** 3, 2))`,
        hints: [L('Формулата: (f(x + h) - f(x - h)) / (2 * h)', 'The formula: (f(x + h) - f(x - h)) / (2 * h)')],
        tests: [
          { name: "sin'(0) ≈ 1", code: py`assert abs(derivative(math.sin, 0) - 1) < 1e-6` },
          { name: L("(x³)' в 2 ≈ 12", "(x³)' at 2 ≈ 12"), code: L(py`d = derivative(lambda x: x**3, 2); assert abs(d - 12) < 1e-4, f'получих {d}'`, py`d = derivative(lambda x: x**3, 2); assert abs(d - 12) < 1e-4, f'got {d}'`) },
          { name: "exp'(1) ≈ e", code: py`assert abs(derivative(math.exp, 1) - math.e) < 1e-5` },
          { name: L('централна разлика', 'central difference'), code: L(py`d = derivative(lambda x: x**2, 1, h=0.5); assert abs(d - 2) < 1e-9, 'с h=0.5 централната разлика за x² дава точно 2 — провери формулата'`, py`d = derivative(lambda x: x**2, 1, h=0.5); assert abs(d - 2) < 1e-9, 'with h=0.5 the central difference of x² is exactly 2 — check your formula'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 5
    {
      id: 'integrals',
      title: L('Площ под кривата', 'Area under the curve'),
      emoji: '📐',
      xp: 90,
      source: L('McIntyre, гл. 4 „Integrals and The Fundamental Theorem“ (Riemann Sums); Gingrich, §2.7 „Integration“', 'McIntyre, ch. 4 “Integrals and The Fundamental Theorem” (Riemann Sums); Gingrich, §2.7 “Integration”'),
      theory: L(md`
### Какво е интеграл
**Определеният интеграл** \`∫ₐᵇ f(x) dx\` е **натрупването** на f от a до b — геометрично, площта между кривата и оста x (части под оста се броят с минус). Ако f е скорост, интегралът е изминатият път; ако е мощност — енергията.

### Риманови суми
Идеята на Бернхард Риман: нарежи интервала на **n** тесни ивици с ширина \`dx = (b − a) / n\`, апроксимирай всяка с правоъгълник и събери площите. Различните варианти избират височината различно:
- **лява сума** — f в левия край на ивицата
- **дясна сума** — f в десния край
- **средна (midpoint)** — f в средата: \`f(a + (i + 0.5)·dx)\`. Грешките отляво и отдясно на средата почти се компенсират, затова е **много по-точна**
- **трапецовидно правило** — свързва краищата с права линия (трапец) вместо правоъгълник

При n → ∞ всички клонят към една и съща стойност — интеграла. Средната сума и трапецът имат грешка ~1/n², лявата и дясната — само ~1/n.

### Основната теорема на анализа
Интегрирането и диференцирането са **обратни операции**. Ако F' = f (F е **примитивна** на f), то
~~~
∫ₐᵇ f(x) dx = F(b) − F(a)
~~~
Пример: примитивна на x² е x³/3, затова ∫₀¹ x² dx = 1/3 − 0 = **1/3**. Тази теорема свързва „наклоните“ от предишното ниво с „площите“ тук.

### Защо числено?
Много интеграли нямат формула с елементарни функции — например \`∫ e^(−x²) dx\`, сърцето на нормалното разпределение в статистиката. Тогава численото интегриране е единственият път. В науката се ползват по-напреднали методи (Симпсън, Гаусови квадратури — Gingrich, §2.7), а в Python: \`scipy.integrate.quad\`.

### Красив резултат
\`∫₀¹ 4/(1 + x²) dx = π\`. С няколко реда код можеш да смяташ π!

### Научи повече
- [Риманова сума (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_sum)
- [Основна теорема на анализа (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)
- [scipy.integrate.quad](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.quad.html)
`, md`
### What an integral is
The **definite integral** \`∫ₐᵇ f(x) dx\` is the **accumulation** of f from a to b — geometrically, the area between the curve and the x-axis (parts below the axis count as negative). If f is a speed, the integral is the distance travelled; if it is power, the energy.

### Riemann sums
Bernhard Riemann’s idea: cut the interval into **n** thin strips of width \`dx = (b − a) / n\`, approximate each with a rectangle and add up the areas. The variants differ in how they choose the height:
- **left sum** — f at the left edge of the strip
- **right sum** — f at the right edge
- **midpoint** — f in the middle: \`f(a + (i + 0.5)·dx)\`. The errors on either side of the midpoint nearly cancel, so it is **much more accurate**
- **trapezoidal rule** — joins the edges with a straight line (a trapezoid) instead of a rectangle

As n → ∞ they all approach the same value — the integral. Midpoint and trapezoid have error ~1/n², left and right only ~1/n.

### The Fundamental Theorem of Calculus
Integration and differentiation are **inverse operations**. If F' = f (F is an **antiderivative** of f), then
~~~
∫ₐᵇ f(x) dx = F(b) − F(a)
~~~
Example: an antiderivative of x² is x³/3, so ∫₀¹ x² dx = 1/3 − 0 = **1/3**. This theorem links the “slopes” of the previous level with the “areas” here.

### Why numerically?
Many integrals have no formula in elementary functions — for example \`∫ e^(−x²) dx\`, the heart of the normal distribution in statistics. Then numerical integration is the only way. Science uses more advanced methods (Simpson, Gaussian quadrature — Gingrich, §2.7), and in Python: \`scipy.integrate.quad\`.

### A beautiful result
\`∫₀¹ 4/(1 + x²) dx = π\`. A few lines of code can compute π!

### Learn more
- [Riemann sum (Wikipedia)](https://en.wikipedia.org/wiki/Riemann_sum)
- [Fundamental theorem of calculus (Wikipedia)](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus)
- [scipy.integrate.quad](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.quad.html)
`),
      example: {
        code: L(py`def left_sum(f, a, b, n):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(n)) * dx

def trapezoid(f, a, b, n):
    dx = (b - a) / n
    s = (f(a) + f(b)) / 2 + sum(f(a + i * dx) for i in range(1, n))
    return s * dx

f = lambda x: x ** 2
for n in [4, 40, 400]:
    print(f'n={n:4}: лява={left_sum(f, 0, 1, n):.6f}  трапец={trapezoid(f, 0, 1, n):.6f}')
print('Точно: 1/3 =', 1/3)

import matplotlib.pyplot as plt
n, a, b = 8, 0, 1
dx = (b - a) / n
xs = [i / 200 for i in range(201)]
plt.plot(xs, [f(x) for x in xs], 'k', lw=2)
plt.bar([a + i * dx for i in range(n)], [f(a + i * dx) for i in range(n)], width=dx, align='edge', alpha=0.4, edgecolor='tab:blue')
plt.title(f'Лява Риманова сума, n = {n}: {left_sum(f, a, b, n):.4f}')
plt.show()`, py`def left_sum(f, a, b, n):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(n)) * dx

def trapezoid(f, a, b, n):
    dx = (b - a) / n
    s = (f(a) + f(b)) / 2 + sum(f(a + i * dx) for i in range(1, n))
    return s * dx

f = lambda x: x ** 2
for n in [4, 40, 400]:
    print(f'n={n:4}: left={left_sum(f, 0, 1, n):.6f}  trapezoid={trapezoid(f, 0, 1, n):.6f}')
print('Exact: 1/3 =', 1/3)

import matplotlib.pyplot as plt
n, a, b = 8, 0, 1
dx = (b - a) / n
xs = [i / 200 for i in range(201)]
plt.plot(xs, [f(x) for x in xs], 'k', lw=2)
plt.bar([a + i * dx for i in range(n)], [f(a + i * dx) for i in range(n)], width=dx, align='edge', alpha=0.4, edgecolor='tab:blue')
plt.title(f'Left Riemann sum, n = {n}: {left_sum(f, a, b, n):.4f}')
plt.show()`)
      },
      quiz: [
        { q: L('Каква е ширината на една ивица при n парчета от a до b?', 'What is the width of one strip with n pieces from a to b?'), options: ['n / (b - a)', '(b - a) / n', 'b - a', '1 / n'], answer: 1, explain: L('Интервалът се разделя на n равни части.', 'The interval is split into n equal parts.') },
        { q: L('Колко е ∫₀¹ x² dx?', 'What is ∫₀¹ x² dx?'), options: ['1/2', '1/3', '1', '2'], answer: 1, explain: L('F(x) = x³/3 → F(1) − F(0) = 1/3.', 'F(x) = x³/3 → F(1) − F(0) = 1/3.') },
        { q: L('Какво свързва Основната теорема на анализа?', 'What does the Fundamental Theorem of Calculus connect?'), options: [L('Граници и редове', 'Limits and series'), L('Производни и интеграли', 'Derivatives and integrals'), L('Вектори и матрици', 'Vectors and matrices'), L('Вероятност и статистика', 'Probability and statistics')], answer: 1, explain: L('Интегрирането е обратно на диференцирането.', 'Integration is the inverse of differentiation.') },
        { q: L('Коя сума е най-точна при едно и също n?', 'Which sum is most accurate for the same n?'), options: [L('лява', 'left'), L('дясна', 'right'), L('средна (midpoint)', 'midpoint'), L('всички са еднакви', 'all are equal')], answer: 2, explain: L('Грешката на средната сума е ~1/n², на лявата ~1/n.', 'The midpoint error is ~1/n², the left one ~1/n.') }
      ],
      challenge: {
        task: L(md`Напиши \`midpoint(f, a, b, n)\` — **средна** Риманова сума с n правоъгълника.

\`midpoint(lambda x: x**2, 0, 1, 1000)\` ≈ \`0.333333\`

Бонус мисъл: колко е \`4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000)\`? 🥧`, md`Write \`midpoint(f, a, b, n)\` — the **midpoint** Riemann sum with n rectangles.

\`midpoint(lambda x: x**2, 0, 1, 1000)\` ≈ \`0.333333\`

Bonus thought: what is \`4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000)\`? 🥧`),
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
        hints: [L('Средата на i-тия правоъгълник е a + (i + 0.5) * dx.', 'The middle of the i-th rectangle is a + (i + 0.5) * dx.'), L('Не забравяй да умножиш сбора по dx.', 'Don’t forget to multiply the sum by dx.')],
        tests: [
          { name: L('∫x² от 0 до 1', '∫x² from 0 to 1'), code: L(py`r = midpoint(lambda x: x**2, 0, 1, 1000); assert abs(r - 1/3) < 1e-6, f'получих {r}'`, py`r = midpoint(lambda x: x**2, 0, 1, 1000); assert abs(r - 1/3) < 1e-6, f'got {r}'`) },
          { name: 'π', code: py`import math; assert abs(4 * midpoint(lambda x: 1/(1+x*x), 0, 1, 1000) - math.pi) < 1e-6` },
          { name: L('линейна функция', 'linear function'), code: L(py`assert abs(midpoint(lambda x: 2*x + 1, 0, 2, 3) - 6) < 1e-9, 'за права линия средната сума е точна'`, py`assert abs(midpoint(lambda x: 2*x + 1, 0, 2, 3) - 6) < 1e-9, 'for a straight line the midpoint sum is exact'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 6 BOSS
    {
      id: 'linalg',
      title: L('БОС: Матрици и NumPy', 'BOSS: Matrices and NumPy'),
      emoji: '🔷',
      boss: true,
      xp: 150,
      source: L('Rayfield, гл. 4 „Linear Algebra for Business and Finance“ (портфейл, собствени стойности); McIntyre, гл. 5 (NumPy Arrays) и гл. 6 „Linear Algebra and Vector Graphics“', 'Rayfield, ch. 4 “Linear Algebra for Business and Finance” (portfolio, eigenvalues); McIntyre, ch. 5 (NumPy Arrays) and ch. 6 “Linear Algebra and Vector Graphics”'),
      theory: L(md`
### Вектори и матрици
**Векторът** е подреден списък от числа — точка в пространството, посока, или ред от таблица (цени на 3 акции). **Матрицата** е таблица от числа с m реда и n колони. Линейната алгебра е езикът на компютърната графика, машинното обучение, оптимизацията и финансите.

### NumPy
Обикновените списъци на Python са бавни за числа. **NumPy** пази числата в непрекъснат блок памет и прилага операциите **върху всички елементи наведнъж** (векторизация) — често 10–100 пъти по-бързо.
~~~
import numpy as np
v = np.array([3, 4])
v * 2          # [6, 8]     — поелементно, без цикъл
v + 10         # [13, 14]   — broadcasting: скаларът се „разпъва“
A.shape        # размерите (редове, колони)
A.T            # транспонирана
~~~

### Основни операции
- **Скаларно произведение** \`a @ b\` (или \`np.dot\`): \`Σ aᵢ·bᵢ\`. Мери доколко два вектора „сочат в една посока“; \`a·b = 0\` ⇔ перпендикулярни.
- **Норма (дължина)** \`np.linalg.norm(v)\` = \`√(v·v)\` — Питагор в n измерения.
- **Матрично умножение** \`A @ B\`: елементът (i, j) е скаларното произведение на ред i от A и колона j от B. Изисква колоните на A да са колкото редовете на B. **Не е комутативно**: \`A @ B ≠ B @ A\` по принцип. (Внимание: \`A * B\` в NumPy е **поелементно**, не матрично!)

### Портфейл (по Rayfield)
Ако \`w\` са **теглата** на активите (частите от парите, сбор 1), а \`r\` — възвръщаемостите им за период, възвръщаемостта на портфейла е **скаларното произведение** \`w @ r\`. Ако \`R\` е матрица с ред за всеки ден и колона за всеки актив, \`R @ w\` дава възвръщаемостта за **всички дни наведнъж**. Дневната възвръщаемост от цени е \`prices[1:] / prices[:-1] − 1\`.

### Линейни трансформации (по McIntyre)
Всяка матрица 2×2 е **трансформация на равнината** — завъртане, мащабиране, отразяване, срязване. Завъртане на ъгъл θ (обратно на часовниковата стрелка):
~~~
R(θ) = [[cos θ, −sin θ],
        [sin θ,  cos θ]]
~~~
Новата точка е \`R @ p\`. Завъртането **запазва дължините** — добра проверка за кода ти. Последователни трансформации се комбинират чрез умножение на матриците им. Така работи всяка 2D/3D графика.

### Собствени стойности (Rayfield)
Собственият вектор v на матрица A само се **мащабира** при трансформацията: \`A v = λ v\`; λ е собствената стойност. Те показват „естествените посоки“ на системата — дали тя се успокоява (|λ| < 1) или експлодира (|λ| > 1) в дългосрочен план. \`np.linalg.eig(A)\`.

⏳ Първото пускане зарежда NumPy — отнема няколко секунди.

### Научи повече
- [NumPy: the absolute basics for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html)
- [3Blue1Brown — Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra)
- [Матрица на въртене (Wikipedia)](https://en.wikipedia.org/wiki/Rotation_matrix)
`, md`
### Vectors and matrices
A **vector** is an ordered list of numbers — a point in space, a direction, or a row of a table (prices of 3 stocks). A **matrix** is a table of numbers with m rows and n columns. Linear algebra is the language of computer graphics, machine learning, optimisation and finance.

### NumPy
Plain Python lists are slow for numbers. **NumPy** stores numbers in one contiguous block of memory and applies operations **to all elements at once** (vectorisation) — often 10–100 times faster.
~~~
import numpy as np
v = np.array([3, 4])
v * 2          # [6, 8]     — element-wise, no loop
v + 10         # [13, 14]   — broadcasting: the scalar is “stretched”
A.shape        # dimensions (rows, columns)
A.T            # transpose
~~~

### Core operations
- **Dot product** \`a @ b\` (or \`np.dot\`): \`Σ aᵢ·bᵢ\`. Measures how much two vectors “point the same way”; \`a·b = 0\` ⇔ perpendicular.
- **Norm (length)** \`np.linalg.norm(v)\` = \`√(v·v)\` — Pythagoras in n dimensions.
- **Matrix multiplication** \`A @ B\`: entry (i, j) is the dot product of row i of A and column j of B. A must have as many columns as B has rows. It is **not commutative**: \`A @ B ≠ B @ A\` in general. (Careful: \`A * B\` in NumPy is **element-wise**, not a matrix product!)

### A portfolio (after Rayfield)
If \`w\` are the asset **weights** (shares of the money, summing to 1) and \`r\` their returns for a period, the portfolio return is the **dot product** \`w @ r\`. If \`R\` is a matrix with a row per day and a column per asset, \`R @ w\` gives the return for **every day at once**. Daily returns from prices are \`prices[1:] / prices[:-1] − 1\`.

### Linear transformations (after McIntyre)
Every 2×2 matrix is a **transformation of the plane** — rotation, scaling, reflection, shear. A rotation by angle θ (counter-clockwise):
~~~
R(θ) = [[cos θ, −sin θ],
        [sin θ,  cos θ]]
~~~
The new point is \`R @ p\`. A rotation **preserves lengths** — a good check for your code. Successive transformations combine by multiplying their matrices. That’s how all 2D/3D graphics work.

### Eigenvalues (Rayfield)
An eigenvector v of a matrix A is only **scaled** by the transformation: \`A v = λ v\`; λ is the eigenvalue. They reveal the system’s “natural directions” — whether it settles down (|λ| < 1) or blows up (|λ| > 1) in the long run. \`np.linalg.eig(A)\`.

⏳ The first run loads NumPy — it takes a few seconds.

### Learn more
- [NumPy: the absolute basics for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html)
- [3Blue1Brown — Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra)
- [Rotation matrix (Wikipedia)](https://en.wikipedia.org/wiki/Rotation_matrix)
`),
      example: {
        code: L(py`import numpy as np

v = np.array([3, 4])
print('Дължина:', np.linalg.norm(v))
print('2·v =', 2 * v, '  v + 10 =', v + 10)

A = np.array([[1, 2], [3, 4]])
B = np.array([[0, 1], [1, 0]])
print('A @ B =\n', A @ B)
print('B @ A =\n', B @ A, '  ← различно!')
print('A * B (поелементно) =\n', A * B)

prices = np.array([[100, 50], [102, 49], [105, 51], [103, 53]])
returns = prices[1:] / prices[:-1] - 1      # дневна възвръщаемост
w = np.array([0.6, 0.4])
print('Портфейл по дни:', np.round(returns @ w, 4))

vals, vecs = np.linalg.eig(np.array([[2, 0], [0, 3]]))
print('Собствени стойности:', vals)`, py`import numpy as np

v = np.array([3, 4])
print('Length:', np.linalg.norm(v))
print('2·v =', 2 * v, '  v + 10 =', v + 10)

A = np.array([[1, 2], [3, 4]])
B = np.array([[0, 1], [1, 0]])
print('A @ B =\n', A @ B)
print('B @ A =\n', B @ A, '  ← different!')
print('A * B (element-wise) =\n', A * B)

prices = np.array([[100, 50], [102, 49], [105, 51], [103, 53]])
returns = prices[1:] / prices[:-1] - 1      # daily returns
w = np.array([0.6, 0.4])
print('Portfolio per day:', np.round(returns @ w, 4))

vals, vecs = np.linalg.eig(np.array([[2, 0], [0, 3]]))
print('Eigenvalues:', vals)`)
      },
      quiz: [
        { q: L('Какво дава np.array([1,2]) @ np.array([3,4])?', 'What does np.array([1,2]) @ np.array([3,4]) give?'), options: ['[3, 8]', '11', '[4, 6]', '10'], answer: 1, explain: L('Скаларно произведение: 1·3 + 2·4 = 11.', 'Dot product: 1·3 + 2·4 = 11.') },
        { q: L('Каква е дължината на вектора (3, 4)?', 'What is the length of the vector (3, 4)?'), options: ['7', '5', '12', '25'], answer: 1, explain: L('√(3² + 4²) = 5.', '√(3² + 4²) = 5.') },
        { q: L('Какво прави ротационна матрица с θ = 90° с точката (1, 0)?', 'What does a rotation matrix with θ = 90° do to the point (1, 0)?'), options: ['(0, 1)', '(1, 1)', '(-1, 0)', '(0, -1)'], answer: 0, explain: L('Завъртане обратно на часовниковата стрелка на 90°.', 'A 90° counter-clockwise rotation.') },
        { q: L('Какво прави A * B за две NumPy матрици?', 'What does A * B do for two NumPy matrices?'), options: [L('Матрично умножение', 'Matrix multiplication'), L('Поелементно умножение', 'Element-wise multiplication'), L('Скаларно произведение', 'Dot product'), L('Грешка', 'Error')], answer: 1, explain: L('За матрично умножение се ползва @.', 'Use @ for matrix multiplication.') }
      ],
      challenge: {
        task: L(md`Използвай **NumPy**:

1. \`portfolio_return(weights, returns)\` — връща възвръщаемостта на портфейла (скаларно произведение) като \`float\`.
2. \`rotate(point, degrees)\` — завърта 2D точка около началото на дадения ъгъл (в градуси) чрез ротационна матрица и връща \`np.array\`.

\`rotate([1, 0], 90)\` → ≈ \`[0, 1]\``, md`Use **NumPy**:

1. \`portfolio_return(weights, returns)\` — returns the portfolio return (a dot product) as a \`float\`.
2. \`rotate(point, degrees)\` — rotates a 2D point about the origin by the given angle (in degrees) using a rotation matrix and returns an \`np.array\`.

\`rotate([1, 0], 90)\` → ≈ \`[0, 1]\``),
        starter: L(py`import numpy as np

def portfolio_return(weights, returns):
    return 0.0

def rotate(point, degrees):
    theta = np.radians(degrees)
    R = np.array([[1, 0], [0, 1]])   # поправи матрицата
    return R @ np.array(point)

print(portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]))
print(np.round(rotate([1, 0], 90), 6))`, py`import numpy as np

def portfolio_return(weights, returns):
    return 0.0

def rotate(point, degrees):
    theta = np.radians(degrees)
    R = np.array([[1, 0], [0, 1]])   # fix this matrix
    return R @ np.array(point)

print(portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]))
print(np.round(rotate([1, 0], 90), 6))`),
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
        hints: [L('np.dot(weights, returns) прави скаларното произведение.', 'np.dot(weights, returns) computes the dot product.'), L('R = [[cos, -sin], [sin, cos]] с theta в радиани.', 'R = [[cos, -sin], [sin, cos]] with theta in radians.')],
        tests: [
          { name: L('портфейл', 'portfolio'), code: L(py`r = portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]); assert abs(r - 0.061) < 1e-9, f'получих {r}'`, py`r = portfolio_return([0.5, 0.3, 0.2], [0.10, 0.05, -0.02]); assert abs(r - 0.061) < 1e-9, f'got {r}'`) },
          { name: 'rotate 90°', code: py`assert np.allclose(rotate([1, 0], 90), [0, 1])` },
          { name: 'rotate 180°', code: py`assert np.allclose(rotate([2, 3], 180), [-2, -3])` },
          { name: L('запазва дължината', 'preserves length'), code: py`p = rotate([3, 4], 37); assert abs(np.linalg.norm(p) - 5) < 1e-9` }
        ]
      }
    }
  ]
}
