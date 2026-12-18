// Practice tasks (★★ / ★★★) for World 0 — The Logic Gate, keyed by lesson id.
import { L, py, md } from '../i18n.js'

export default {
  truth: [
    {
      stars: 2,
      title: L('Еднакъв знак', 'Same sign'),
      task: L(md`Напиши \`same_sign(a, b)\` → \`True\`, ако a и b са или и двете положителни, или и двете отрицателни (нулата няма знак → \`False\`).

Подсказка: какъв е знакът на произведението \`a * b\`?`, md`Write \`same_sign(a, b)\` → \`True\` if a and b are both positive or both negative (zero has no sign → \`False\`).

Hint: what is the sign of the product \`a * b\`?`),
      hint: L('Произведението е положително точно тогава: a * b > 0.', 'The product is positive exactly then: a * b > 0.'),
      starter: py`def same_sign(a, b):
    return False

print(same_sign(3, 5), same_sign(-2, 4), same_sign(-1, -9), same_sign(0, 7))`,
      solution: py`def same_sign(a, b):
    return a * b > 0

print(same_sign(3, 5), same_sign(-2, 4), same_sign(-1, -9), same_sign(0, 7))`,
      tests: [
        { name: 'same_sign', code: py`assert [same_sign(3, 5), same_sign(-2, 4), same_sign(-1, -9), same_sign(0, 7)] == [True, False, True, False]` }
      ]
    },
    {
      stars: 3,
      title: L('Колко са истина?', 'How many are true?'),
      task: L(md`Напиши \`count_true(values)\` → колко от стойностите в списъка са „истина“ за \`bool()\`. Трик: \`True\` е 1, а \`sum()\` събира списък.

\`count_true([0, 'a', '', [1], None, 7])\` → \`3\``, md`Write \`count_true(values)\` → how many of the values in the list are “true” for \`bool()\`. Trick: \`True\` is 1, and \`sum()\` adds up a list.

\`count_true([0, 'a', '', [1], None, 7])\` → \`3\``),
      hint: L('sum(bool(v) for v in values) или sum(map(bool, values)).', 'sum(bool(v) for v in values) or sum(map(bool, values)).'),
      starter: py`def count_true(values):
    return 0

print(count_true([0, 'a', '', [1], None, 7]))`,
      solution: py`def count_true(values):
    return sum(bool(v) for v in values)

print(count_true([0, 'a', '', [1], None, 7]))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert count_true([0, 'a', '', [1], None, 7]) == 3` },
        { name: L('празен', 'empty'), code: py`assert count_true([]) == 0 and count_true([True, True, False]) == 2` }
      ]
    }
  ],
  gates: [
    {
      stars: 2,
      title: L('Високосна година', 'Leap year'),
      task: L(md`Година е **високосна**, ако се дели на 4, **но не** на 100 — **освен** ако се дели на 400. Напиши \`is_leap(year)\` с един логически израз.

2024 → да, 1900 → не, 2000 → да.`, md`A year is a **leap year** if it is divisible by 4 **but not** by 100 — **unless** it is divisible by 400. Write \`is_leap(year)\` as one logical expression.

2024 → yes, 1900 → no, 2000 → yes.`),
      hint: L('(year % 4 == 0 and year % 100 != 0) or year % 400 == 0', '(year % 4 == 0 and year % 100 != 0) or year % 400 == 0'),
      starter: py`def is_leap(year):
    return False

print([is_leap(y) for y in (2024, 1900, 2000, 2023)])`,
      solution: py`def is_leap(year):
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0

print([is_leap(y) for y in (2024, 1900, 2000, 2023)])`,
      tests: [
        { name: L('примери', 'examples'), code: py`assert [is_leap(y) for y in (2024, 1900, 2000, 2023, 2100, 2400)] == [True, False, True, False, False, True]` },
        { name: L('като calendar', 'like calendar'), code: py`import calendar; assert all(is_leap(y) == calendar.isleap(y) for y in range(1, 3001))` }
      ]
    },
    {
      stars: 3,
      title: L('Мнозинство', 'Majority'),
      task: L(md`Напиши \`majority(a, b, c)\` → \`True\`, ако **поне два** от трите входа са истина. Използвай **само** \`and\` и \`or\` — без \`+\`, \`sum\`, \`count\` и \`if\`. (Такава порта гласува в космически апарати с три еднакви компютъра.)`, md`Write \`majority(a, b, c)\` → \`True\` if **at least two** of the three inputs are true. Use **only** \`and\` and \`or\` — no \`+\`, \`sum\`, \`count\` or \`if\`. (Such a gate votes in spacecraft with three identical computers.)`),
      hint: L('Поне два: (a and b) or (a and c) or (b and c).', 'At least two: (a and b) or (a and c) or (b and c).'),
      starter: py`def majority(a, b, c):
    return False

print(majority(True, False, True), majority(False, False, True))`,
      solution: py`def majority(a, b, c):
    return (a and b) or (a and c) or (b and c)

print(majority(True, False, True), majority(False, False, True))`,
      tests: [
        { name: L('всички 8 входа', 'all 8 inputs'), code: py`from itertools import product
assert all(bool(majority(a, b, c)) == (a + b + c >= 2) for a, b, c in product((False, True), repeat=3))` },
        { name: L('само and/or', 'only and/or'), code: py`import re; src = re.sub(r'#.*', '', _source).split('print(')[0]; assert '+' not in src and 'sum(' not in src and 'count' not in src and not re.search(r'\bif\b', src)` }
      ]
    }
  ],
  'truth-tables': [
    {
      stars: 2,
      title: L('Колко реда са истина?', 'How many rows are true?'),
      task: L(md`Напиши \`true_rows(f, n)\` → броя на комбинациите от n входа (0/1), за които \`f\` е истина. Например за AND на 3 входа е 1, за OR на 3 входа — 7.`, md`Write \`true_rows(f, n)\` → the number of combinations of n inputs (0/1) for which \`f\` is true. For example for a 3-input AND it is 1, for a 3-input OR it is 7.`),
      hint: L('sum(bool(f(*v)) for v in product([0, 1], repeat=n))', 'sum(bool(f(*v)) for v in product([0, 1], repeat=n))'),
      starter: py`from itertools import product

def true_rows(f, n):
    return 0

print(true_rows(lambda a, b, c: a and b and c, 3), true_rows(lambda a, b, c: a or b or c, 3))`,
      solution: py`from itertools import product

def true_rows(f, n):
    return sum(bool(f(*v)) for v in product([0, 1], repeat=n))

print(true_rows(lambda a, b, c: a and b and c, 3), true_rows(lambda a, b, c: a or b or c, 3))`,
      tests: [
        { name: 'AND / OR', code: py`assert true_rows(lambda a, b, c: a and b and c, 3) == 1 and true_rows(lambda a, b, c: a or b or c, 3) == 7` },
        { name: 'XOR', code: py`assert true_rows(lambda x, y: x != y, 2) == 2 and true_rows(lambda x: 1, 1) == 2` }
      ]
    },
    {
      stars: 3,
      title: L('Функция по номер', 'A function from its number'),
      task: L(md`Обратната задача на мисията: по номер 0–15 от таблицата построй функцията. Напиши \`make_function(number)\` → функция \`f(x, y)\`, която връща 0 или 1.

Изходната колона е номерът в двоичен вид: за ред \`(x, y)\` индексът е \`2·x + y\`, а битът на най-лявата позиция (ред 00) е старшият. Тоест \`f(x, y) = (number >> (3 - (2*x + y))) & 1\`.

\`make_function(6)\` е Xor, \`make_function(14)\` е Nand.`, md`The reverse of the mission: build the function from its number 0–15 in the table. Write \`make_function(number)\` → a function \`f(x, y)\` returning 0 or 1.

The output column is the number in binary: for the row \`(x, y)\` the index is \`2·x + y\`, and the leftmost position (row 00) is the most significant bit. That is \`f(x, y) = (number >> (3 - (2*x + y))) & 1\`.

\`make_function(6)\` is Xor, \`make_function(14)\` is Nand.`),
      hint: L('Върни lambda x, y: (number >> (3 - (2 * x + y))) & 1.', 'Return lambda x, y: (number >> (3 - (2 * x + y))) & 1.'),
      starter: py`def make_function(number):
    return lambda x, y: 0

xor = make_function(6)
print([xor(x, y) for x in (0, 1) for y in (0, 1)])`,
      solution: py`def make_function(number):
    return lambda x, y: (number >> (3 - (2 * x + y))) & 1

xor = make_function(6)
print([xor(x, y) for x in (0, 1) for y in (0, 1)])`,
      tests: [
        { name: 'Xor / Nand', code: py`col = lambda f: [f(x, y) for x in (0, 1) for y in (0, 1)]; assert col(make_function(6)) == [0, 1, 1, 0] and col(make_function(14)) == [1, 1, 1, 0]` },
        { name: L('всички 16', 'all 16'), code: py`col = lambda f: [f(x, y) for x in (0, 1) for y in (0, 1)]; assert all(int(''.join(map(str, col(make_function(k)))), 2) == k for k in range(16))` }
      ]
    }
  ],
  laws: [
    {
      stars: 2,
      title: L('Тавтология', 'Tautology'),
      task: L(md`**Тавтология** е израз, който е истина при **всички** входове (като \`x or not x\`), а **противоречие** — лъжа при всички (като \`x and not x\`). Напиши \`is_tautology(f, n)\` и \`is_contradiction(f, n)\`.`, md`A **tautology** is an expression that is true for **all** inputs (like \`x or not x\`), and a **contradiction** is false for all of them (like \`x and not x\`). Write \`is_tautology(f, n)\` and \`is_contradiction(f, n)\`.`),
      hint: L('all(f(*v) for v in product(...)) и not any(...).', 'all(f(*v) for v in product(...)) and not any(...).'),
      starter: py`from itertools import product

def is_tautology(f, n):
    return False

def is_contradiction(f, n):
    return False

print(is_tautology(lambda x: x or not x, 1), is_contradiction(lambda x: x and not x, 1))`,
      solution: py`from itertools import product

def is_tautology(f, n):
    return all(f(*v) for v in product([False, True], repeat=n))

def is_contradiction(f, n):
    return not any(f(*v) for v in product([False, True], repeat=n))

print(is_tautology(lambda x: x or not x, 1), is_contradiction(lambda x: x and not x, 1))`,
      tests: [
        { name: L('прости', 'simple'), code: py`assert is_tautology(lambda x: x or not x, 1) and is_contradiction(lambda x: x and not x, 1) and not is_tautology(lambda x: x, 1)` },
        { name: L('импликация', 'implication'), code: py`assert is_tautology(lambda p, q: (not (p and (not p or q))) or q, 2) and not is_contradiction(lambda p, q: p != q, 2)` }
      ]
    },
    {
      stars: 3,
      title: L('Формула от таблица', 'A formula from a table'),
      task: L(md`Всяка функция може да се запише като **ИЛИ от редовете, където е истина** (дизюнктивна нормална форма) — точно така са записани Xor (x·ȳ + x̄·y) и Equivalence в таблицата.

Напиши \`to_dnf(f, names)\` → текст на Python израз: за всеки ред с истина — скоба с \`and\` между имената (с \`not \` пред лъжливите), а скобите — свързани с \` or \`. Ако няма такива редове → \`'False'\`. Редовете обхождай в реда на \`product([False, True], repeat=n)\`.

\`to_dnf(lambda x, y: x != y, ['x', 'y'])\` → \`'(not x and y) or (x and not y)'\``, md`Every function can be written as **an OR of the rows where it is true** (disjunctive normal form) — exactly how Xor (x·ȳ + x̄·y) and Equivalence are written in the table.

Write \`to_dnf(f, names)\` → the text of a Python expression: for each true row, a parenthesis with \`and\` between the names (with \`not \` before the false ones), and the parentheses joined with \` or \`. If there are no such rows → \`'False'\`. Walk the rows in the order of \`product([False, True], repeat=n)\`.

\`to_dnf(lambda x, y: x != y, ['x', 'y'])\` → \`'(not x and y) or (x and not y)'\``),
      hint: L("За ред v: ' and '.join(name if val else 'not ' + name for name, val in zip(names, v)).", "For a row v: ' and '.join(name if val else 'not ' + name for name, val in zip(names, v))."),
      starter: py`from itertools import product

def to_dnf(f, names):
    return 'False'

print(to_dnf(lambda x, y: x != y, ['x', 'y']))`,
      solution: py`from itertools import product

def to_dnf(f, names):
    terms = []
    for v in product([False, True], repeat=len(names)):
        if f(*v):
            terms.append('(' + ' and '.join(n if val else 'not ' + n for n, val in zip(names, v)) + ')')
    return ' or '.join(terms) if terms else 'False'

print(to_dnf(lambda x, y: x != y, ['x', 'y']))`,
      tests: [
        { name: 'Xor', code: py`assert to_dnf(lambda x, y: x != y, ['x', 'y']) == '(not x and y) or (x and not y)'` },
        { name: L('формулата работи', 'the formula works'), code: py`from itertools import product
f = lambda a, b, c: (a or b) and not c
s = to_dnf(f, ['a', 'b', 'c'])
assert all(eval(s, {'a': a, 'b': b, 'c': c}) == bool(f(a, b, c)) for a, b, c in product([False, True], repeat=3))` },
        { name: L('никога истина', 'never true'), code: py`assert to_dnf(lambda x: False, ['x']) == 'False'` }
      ]
    }
  ],
  bits: [
    {
      stars: 2,
      title: L('Двоичен запис', 'Binary form'),
      task: L(md`Напиши \`to_binary(n, width)\` → двоичния запис на n ≥ 0 като текст, допълнен с нули отляво до \`width\` знака — **без** \`bin\` и \`format\`. Използвай \`n & 1\` и \`n >> 1\`.

\`to_binary(50, 8)\` → \`'00110010'\``, md`Write \`to_binary(n, width)\` → the binary form of n ≥ 0 as text, padded with zeros on the left to \`width\` characters — **without** \`bin\` or \`format\`. Use \`n & 1\` and \`n >> 1\`.

\`to_binary(50, 8)\` → \`'00110010'\``),
      hint: L("Повтори width пъти: digits = str(n & 1) + digits; n >>= 1.", "Repeat width times: digits = str(n & 1) + digits; n >>= 1."),
      starter: py`def to_binary(n, width):
    return ''

print(to_binary(50, 8))`,
      solution: py`def to_binary(n, width):
    digits = ''
    for _ in range(width):
        digits = str(n & 1) + digits
        n >>= 1
    return digits

print(to_binary(50, 8))`,
      tests: [
        { name: '50', code: py`assert to_binary(50, 8) == '00110010' and to_binary(0, 4) == '0000' and to_binary(15, 4) == '1111'` },
        { name: L('като format', 'like format'), code: py`assert all(to_binary(n, 10) == f'{n:010b}' for n in range(1024))` },
        { name: L('без bin()', 'no bin()'), code: py`import re; src = re.sub(r'#.*', '', _source); assert 'bin(' not in src and 'format(' not in src and ':b' not in src` }
      ]
    },
    {
      stars: 3,
      title: L('XOR шифър', 'XOR cipher'),
      task: L(md`Напиши \`xor_cipher(data, key)\` → \`bytes\`: всеки байт на \`data\` се XOR-ва със съответния байт на \`key\`, като ключът се повтаря (\`key[i % len(key)]\`). Понеже \`(x ^ k) ^ k == x\`, **същата** функция и шифрира, и дешифрира.

Байтовете в Python са числа 0–255: \`b'Hi'[0]\` е 72, а \`bytes([72, 105])\` е \`b'Hi'\`.`, md`Write \`xor_cipher(data, key)\` → \`bytes\`: each byte of \`data\` is XOR-ed with the matching byte of \`key\`, repeating the key (\`key[i % len(key)]\`). Since \`(x ^ k) ^ k == x\`, the **same** function both encrypts and decrypts.

Bytes in Python are numbers 0–255: \`b'Hi'[0]\` is 72, and \`bytes([72, 105])\` is \`b'Hi'\`.`),
      hint: L('bytes(b ^ key[i % len(key)] for i, b in enumerate(data))', 'bytes(b ^ key[i % len(key)] for i, b in enumerate(data))'),
      starter: L(py`def xor_cipher(data, key):
    return data

secret = xor_cipher('Среща в 7 часа'.encode('utf-8'), b'pyquest')
print(secret)
print(xor_cipher(secret, b'pyquest').decode('utf-8'))`, py`def xor_cipher(data, key):
    return data

secret = xor_cipher('Meet at 7 pm'.encode('utf-8'), b'pyquest')
print(secret)
print(xor_cipher(secret, b'pyquest').decode('utf-8'))`),
      solution: L(py`def xor_cipher(data, key):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))

secret = xor_cipher('Среща в 7 часа'.encode('utf-8'), b'pyquest')
print(secret)
print(xor_cipher(secret, b'pyquest').decode('utf-8'))`, py`def xor_cipher(data, key):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))

secret = xor_cipher('Meet at 7 pm'.encode('utf-8'), b'pyquest')
print(secret)
print(xor_cipher(secret, b'pyquest').decode('utf-8'))`),
      tests: [
        { name: L('известна стойност', 'known value'), code: py`assert xor_cipher(b'ABC', b'\x01') == b'@CB' and xor_cipher(b'\x0f\xf0', b'\xff') == b'\xf0\x0f'` },
        { name: L('двупосочно', 'round trip'), code: py`m = 'Héllo, wörld! ✓'.encode('utf-8'); k = b'key'; c = xor_cipher(m, k); assert c != m and xor_cipher(c, k) == m` },
        { name: L('тип bytes', 'bytes type'), code: py`assert type(xor_cipher(b'abc', b'x')) is bytes` }
      ]
    }
  ],
  adder: [
    {
      stars: 2,
      title: L('Битове ↔ число', 'Bits ↔ number'),
      task: L(md`Суматорът работи със списъци от битове (най-младшият първи). Напиши:
1. \`to_bits(n, width)\` → списък от \`width\` бита на n ≥ 0: \`to_bits(6, 4)\` → \`[0, 1, 1, 0]\`.
2. \`from_bits(bits)\` → числото: \`from_bits([1, 0, 1, 1, 0])\` → \`13\`.`, md`The adder works with bit lists (least significant first). Write:
1. \`to_bits(n, width)\` → a list of \`width\` bits of n ≥ 0: \`to_bits(6, 4)\` → \`[0, 1, 1, 0]\`.
2. \`from_bits(bits)\` → the number: \`from_bits([1, 0, 1, 1, 0])\` → \`13\`.`),
      hint: L('to_bits: [(n >> i) & 1 for i in range(width)]; from_bits: сбор от b << i.', 'to_bits: [(n >> i) & 1 for i in range(width)]; from_bits: the sum of b << i.'),
      starter: py`def to_bits(n, width):
    return []

def from_bits(bits):
    return 0

print(to_bits(6, 4), from_bits([1, 0, 1, 1, 0]))`,
      solution: py`def to_bits(n, width):
    return [(n >> i) & 1 for i in range(width)]

def from_bits(bits):
    return sum(b << i for i, b in enumerate(bits))

print(to_bits(6, 4), from_bits([1, 0, 1, 1, 0]))`,
      tests: [
        { name: L('примери', 'examples'), code: py`assert to_bits(6, 4) == [0, 1, 1, 0] and from_bits([1, 0, 1, 1, 0]) == 13 and from_bits([]) == 0` },
        { name: L('двупосочно', 'round trip'), code: py`assert all(from_bits(to_bits(n, 12)) == n for n in range(4096))` }
      ]
    },
    {
      stars: 3,
      title: L('Отрицателни числа: допълнителен код', 'Negative numbers: two’s complement'),
      task: L(md`Как компютърът пази −5 в 8 бита? С **допълнителен код** (two’s complement): обърни всички битове на 5 и добави 1 → \`11111011\`. Тогава изваждането е просто събиране: a − b = a + (−b), а най-старшият бит показва знака.

Напиши (битовете — най-младшият първи):
1. \`encode(n, width)\` → списък от \`width\` бита за цяло n (и отрицателно) в допълнителен код. Подсказка: \`n & ((1 << width) - 1)\` дава точно тези битове.
2. \`decode(bits)\` → числото обратно: ако старшият бит е 1, числото е отрицателно (извади \`1 << len(bits)\`).`, md`How does a computer store −5 in 8 bits? With **two’s complement**: flip all the bits of 5 and add 1 → \`11111011\`. Then subtraction is just addition: a − b = a + (−b), and the most significant bit shows the sign.

Write (bits — least significant first):
1. \`encode(n, width)\` → a list of \`width\` bits for an integer n (negative too) in two’s complement. Hint: \`n & ((1 << width) - 1)\` gives exactly those bits.
2. \`decode(bits)\` → the number back: if the top bit is 1 the number is negative (subtract \`1 << len(bits)\`).`),
      hint: L('u = n & ((1 << width) - 1); [(u >> i) & 1 for i in range(width)]. В decode: v = сбор от b << i; ако bits[-1]: v -= 1 << len(bits).', 'u = n & ((1 << width) - 1); [(u >> i) & 1 for i in range(width)]. In decode: v = the sum of b << i; if bits[-1]: v -= 1 << len(bits).'),
      starter: py`def encode(n, width):
    return [0] * width

def decode(bits):
    return 0

print(encode(-5, 8)[::-1], decode(encode(-5, 8)))`,
      solution: py`def encode(n, width):
    u = n & ((1 << width) - 1)
    return [(u >> i) & 1 for i in range(width)]

def decode(bits):
    v = sum(b << i for i, b in enumerate(bits))
    if bits and bits[-1]:
        v -= 1 << len(bits)
    return v

print(encode(-5, 8)[::-1], decode(encode(-5, 8)))`,
      tests: [
        { name: '-5', code: py`assert encode(-5, 8)[::-1] == [1, 1, 1, 1, 1, 0, 1, 1] and encode(5, 8)[::-1] == [0, 0, 0, 0, 0, 1, 0, 1]` },
        { name: L('целият обхват', 'the whole range'), code: py`assert all(decode(encode(n, 8)) == n for n in range(-128, 128))` },
        { name: L('изваждане чрез събиране', 'subtracting by adding'), code: py`a, b = 20, 33; s = (sum(x << i for i, x in enumerate(encode(a, 8))) + sum(x << i for i, x in enumerate(encode(-b, 8)))) & 255; assert decode([(s >> i) & 1 for i in range(8)]) == a - b` }
      ]
    }
  ]
}
