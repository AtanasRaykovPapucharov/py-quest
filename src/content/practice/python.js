// Practice tasks (★★ / ★★★) for the Python world, keyed by lesson id.
// Inspired by Inden "Python Challenges" (ch. 2–6, 9) and McGrath "Python in easy steps".
import { L, py, md } from '../i18n.js'

export default {
  hello: [
    {
      stars: 2,
      title: L('Визитка', 'Business card'),
      task: L(md`Напиши \`card(name, city)\`, която **връща** (не печата) низа \`'Аз съм <name> от <city>.'\`.

\`card('Ива', 'Варна')\` → \`'Аз съм Ива от Варна.'\``, md`Write \`card(name, city)\` that **returns** (doesn’t print) the string \`'I am <name> from <city>.'\`.

\`card('Ivy', 'York')\` → \`'I am Ivy from York.'\``),
      hint: L('Използвай f-string: f"Аз съм {name} от {city}."', 'Use an f-string: f"I am {name} from {city}."'),
      starter: py`def card(name, city):
    pass

print(card('Ivy', 'York'))`,
      solution: L(py`def card(name, city):
    return f'Аз съм {name} от {city}.'

print(card('Ива', 'Варна'))`, py`def card(name, city):
    return f'I am {name} from {city}.'

print(card('Ivy', 'York'))`),
      tests: [
        { name: 'card', code: L(py`assert card('Ива', 'Варна') == 'Аз съм Ива от Варна.'`, py`assert card('Ivy', 'York') == 'I am Ivy from York.'`) },
        { name: L('друго име', 'another name'), code: L(py`assert card('Тед', 'Русе') == 'Аз съм Тед от Русе.'`, py`assert card('Ted', 'Leeds') == 'I am Ted from Leeds.'`) }
      ]
    },
    {
      stars: 3,
      title: L('Рамка от звездички', 'A frame of stars'),
      task: L(md`Напиши \`frame(text)\`, която връща текста в рамка от \`*\` — три реда, разделени с \`\n\`, с по един интервал от двете страни:

\`frame('Hi')\` → \`'******\n* Hi *\n******'\``, md`Write \`frame(text)\` that returns the text inside a frame of \`*\` — three lines joined with \`\n\`, with one space on each side:

\`frame('Hi')\` → \`'******\n* Hi *\n******'\``),
      hint: L("Ширината е len(text) + 4; '*' * n повтаря звездичката.", "The width is len(text) + 4; '*' * n repeats the star."),
      starter: py`def frame(text):
    return text

print(frame('Hi'))`,
      solution: py`def frame(text):
    line = '*' * (len(text) + 4)
    return f'{line}\n* {text} *\n{line}'

print(frame('Hi'))`,
      tests: [
        { name: "frame('Hi')", code: py`assert frame('Hi') == '******\n* Hi *\n******', repr(frame('Hi'))` },
        { name: L('три реда', 'three lines'), code: py`r = frame('Python!').split('\n'); assert len(r) == 3 and len(set(map(len, r))) == 1` }
      ]
    }
  ],
  operators: [
    {
      stars: 2,
      title: L('Секунди в часовник', 'Seconds to a clock'),
      task: L(md`Напиши \`clock(seconds)\` → низ \`'ЧЧ:ММ:СС'\` с водещи нули. Използвай \`//\` и \`%\`.

\`clock(3725)\` → \`'01:02:05'\``, md`Write \`clock(seconds)\` → a string \`'HH:MM:SS'\` with leading zeros. Use \`//\` and \`%\`.

\`clock(3725)\` → \`'01:02:05'\``),
      hint: L("h = s // 3600, m = s % 3600 // 60; f'{h:02}' дава водеща нула.", "h = s // 3600, m = s % 3600 // 60; f'{h:02}' gives a leading zero."),
      starter: py`def clock(seconds):
    return ''

print(clock(3725))`,
      solution: py`def clock(seconds):
    h, rest = divmod(seconds, 3600)
    m, s = divmod(rest, 60)
    return f'{h:02}:{m:02}:{s:02}'

print(clock(3725))`,
      tests: [
        { name: 'clock(3725)', code: py`assert clock(3725) == '01:02:05'` },
        { name: 'clock(0)', code: py`assert clock(0) == '00:00:00'` },
        { name: 'clock(86399)', code: py`assert clock(86399) == '23:59:59'` }
      ]
    },
    {
      stars: 3,
      title: L('Сбор на цифрите', 'Digit sum'),
      task: L(md`Напиши \`digit_sum(n)\` — сборът от цифрите на цяло число (и отрицателно), **без** да го превръщаш в низ: само \`%\` и \`//\`. После \`digital_root(n)\` — повтаряй сбора, докато остане една цифра.

\`digit_sum(-472)\` → \`13\`, \`digital_root(9875)\` → \`2\` (9+8+7+5=29 → 11 → 2)`, md`Write \`digit_sum(n)\` — the sum of the digits of an integer (negatives too), **without** turning it into a string: only \`%\` and \`//\`. Then \`digital_root(n)\` — repeat the sum until one digit remains.

\`digit_sum(-472)\` → \`13\`, \`digital_root(9875)\` → \`2\` (9+8+7+5=29 → 11 → 2)`),
      hint: L('n % 10 е последната цифра, n // 10 я маха. Започни с n = abs(n).', 'n % 10 is the last digit, n // 10 removes it. Start with n = abs(n).'),
      starter: py`def digit_sum(n):
    return 0

def digital_root(n):
    return 0

print(digit_sum(-472), digital_root(9875))`,
      solution: py`def digit_sum(n):
    n = abs(n)
    total = 0
    while n:
        total += n % 10
        n //= 10
    return total

def digital_root(n):
    n = abs(n)
    while n >= 10:
        n = digit_sum(n)
    return n

print(digit_sum(-472), digital_root(9875))`,
      tests: [
        { name: 'digit_sum', code: py`assert digit_sum(-472) == 13 and digit_sum(0) == 0 and digit_sum(10**12) == 1` },
        { name: 'digital_root', code: py`assert digital_root(9875) == 2 and digital_root(7) == 7` },
        { name: L('без str()', 'no str()'), code: py`import re; assert 'str(' not in re.sub(r'#.*', '', _source)` }
      ]
    }
  ],
  flow: [
    {
      stars: 2,
      title: L('Оценка от точки', 'Grade from points'),
      task: L(md`Напиши \`grade(points)\` (0–100): под 50 → \`2\`, 50–59 → \`3\`, 60–74 → \`4\`, 75–89 → \`5\`, 90 и нагоре → \`6\`. Невалидни точки (<0 или >100) → \`None\`.`, md`Write \`grade(points)\` (0–100) returning a letter: below 50 → \`'F'\`, 50–59 → \`'E'\`, 60–74 → \`'C'\`, 75–89 → \`'B'\`, 90 and above → \`'A'\`. Invalid points (<0 or >100) → \`None\`.`),
      hint: L('Провери невалидните първо, после if/elif от най-високия праг надолу.', 'Check invalid values first, then if/elif from the highest threshold down.'),
      starter: py`def grade(points):
    pass

print(grade(77))`,
      solution: L(py`def grade(points):
    if points < 0 or points > 100:
        return None
    if points >= 90:
        return 6
    elif points >= 75:
        return 5
    elif points >= 60:
        return 4
    elif points >= 50:
        return 3
    return 2

print(grade(77))`, py`def grade(points):
    if points < 0 or points > 100:
        return None
    if points >= 90:
        return 'A'
    elif points >= 75:
        return 'B'
    elif points >= 60:
        return 'C'
    elif points >= 50:
        return 'E'
    return 'F'

print(grade(77))`),
      tests: [
        { name: L('граници', 'boundaries'), code: L(py`assert [grade(p) for p in (0, 49, 50, 59, 60, 74, 75, 89, 90, 100)] == [2, 2, 3, 3, 4, 4, 5, 5, 6, 6]`, py`assert [grade(p) for p in (0, 49, 50, 59, 60, 74, 75, 89, 90, 100)] == ['F', 'F', 'E', 'E', 'C', 'C', 'B', 'B', 'A', 'A']`) },
        { name: L('невалидни', 'invalid'), code: py`assert grade(-1) is None and grade(101) is None` }
      ]
    },
    {
      stars: 3,
      title: L('Колац (3n + 1)', 'Collatz (3n + 1)'),
      task: L(md`Догадката на Колац: започни от n; ако е четно — n/2, иначе 3n+1; повтаряй до 1. Напиши \`collatz_steps(n)\` — броя стъпки до 1, и \`longest(limit)\` — числото под \`limit\` с **най-дълга** верига (при равенство — по-малкото).

\`collatz_steps(6)\` → \`8\` (6→3→10→5→16→8→4→2→1)`, md`The Collatz conjecture: start from n; if it’s even → n/2, else 3n+1; repeat until 1. Write \`collatz_steps(n)\` — the number of steps to reach 1, and \`longest(limit)\` — the number below \`limit\` with the **longest** chain (on a tie, the smaller one).

\`collatz_steps(6)\` → \`8\` (6→3→10→5→16→8→4→2→1)`),
      hint: L('while n != 1: ... steps += 1. За longest: max(range(1, limit), key=collatz_steps).', 'while n != 1: ... steps += 1. For longest: max(range(1, limit), key=collatz_steps).'),
      starter: py`def collatz_steps(n):
    return 0

def longest(limit):
    return 1

print(collatz_steps(6), longest(100))`,
      solution: py`def collatz_steps(n):
    steps = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        steps += 1
    return steps

def longest(limit):
    return max(range(1, limit), key=collatz_steps)

print(collatz_steps(6), longest(100))`,
      tests: [
        { name: 'collatz_steps', code: py`assert collatz_steps(6) == 8 and collatz_steps(1) == 0 and collatz_steps(27) == 111` },
        { name: 'longest(100)', code: py`assert longest(100) == 97` },
        { name: 'longest(10)', code: py`assert longest(10) == 9` }
      ]
    }
  ],
  strings: [
    {
      stars: 2,
      title: L('Палиндром', 'Palindrome'),
      task: L(md`Напиши \`is_palindrome(text)\` — \`True\`, ако текстът се чете еднакво в двете посоки, **като пренебрегваш** главни/малки букви, интервали и препинателни знаци (оставяш само букви и цифри — \`ch.isalnum()\`).

\`is_palindrome('Аз обичам мач и боза')\` → \`True\``, md`Write \`is_palindrome(text)\` — \`True\` if the text reads the same both ways, **ignoring** case, spaces and punctuation (keep only letters and digits — \`ch.isalnum()\`).

\`is_palindrome('A man, a plan, a canal: Panama!')\` → \`True\``),
      hint: L("clean = ''.join(ch.lower() for ch in text if ch.isalnum()); после clean == clean[::-1].", "clean = ''.join(ch.lower() for ch in text if ch.isalnum()); then clean == clean[::-1]."),
      starter: py`def is_palindrome(text):
    return False

print(is_palindrome('A man, a plan, a canal: Panama!'))`,
      solution: py`def is_palindrome(text):
    clean = ''.join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]

print(is_palindrome('A man, a plan, a canal: Panama!'))`,
      tests: [
        { name: L('изречения', 'sentences'), code: py`assert is_palindrome('Аз обичам мач и боза') and is_palindrome('A man, a plan, a canal: Panama!')` },
        { name: L('не е', 'not one'), code: py`assert not is_palindrome('Python') and is_palindrome('')` }
      ]
    },
    {
      stars: 3,
      title: L('Компресия RLE', 'RLE compression'),
      task: L(md`**Run-length encoding**: последователни еднакви символи се записват като символ + брой (Inden, гл. 4).
- \`rle_encode('aaabccdddd')\` → \`'a3b1c2d4'\`
- \`rle_decode('a3b1c2d4')\` → \`'aaabccdddd'\` (броят може да е многоцифрен: \`'x12'\`)`, md`**Run-length encoding**: runs of equal characters are written as character + count (Inden, ch. 4).
- \`rle_encode('aaabccdddd')\` → \`'a3b1c2d4'\`
- \`rle_decode('a3b1c2d4')\` → \`'aaabccdddd'\` (the count may have several digits: \`'x12'\`)`),
      hint: L('При кодиране пази текущия символ и брояч. При декодиране събирай цифрите, докато срещнеш буква.', 'When encoding keep the current char and a counter. When decoding collect digits until you meet a letter.'),
      starter: py`def rle_encode(s):
    return ''

def rle_decode(code):
    return ''

print(rle_encode('aaabccdddd'), rle_decode('a3b1c2d4'))`,
      solution: py`def rle_encode(s):
    out = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append(f'{s[i]}{j - i}')
        i = j
    return ''.join(out)

def rle_decode(code):
    out, ch, num = [], None, ''
    for c in code:
        if c.isdigit():
            num += c
        else:
            if ch is not None:
                out.append(ch * int(num))
            ch, num = c, ''
    if ch is not None:
        out.append(ch * int(num))
    return ''.join(out)

print(rle_encode('aaabccdddd'), rle_decode('a3b1c2d4'))`,
      tests: [
        { name: 'encode', code: py`assert rle_encode('aaabccdddd') == 'a3b1c2d4' and rle_encode('') == ''` },
        { name: 'decode', code: py`assert rle_decode('a3b1c2d4') == 'aaabccdddd' and rle_decode('x12') == 'x' * 12` },
        { name: L('двупосочно', 'round trip'), code: py`s = 'zzzzzzzzzzzzzyyx'; assert rle_decode(rle_encode(s)) == s` }
      ]
    }
  ],
  collections: [
    {
      stars: 2,
      title: L('Честота на думите', 'Word frequency'),
      task: L(md`Напиши \`top_words(text, n)\` — списък от n-те най-чести думи като двойки \`(дума, брой)\`, с малки букви. При равен брой — по азбучен ред. Разделяй с \`split()\` и махни \`.,!?\` от краищата.`, md`Write \`top_words(text, n)\` — a list of the n most frequent words as \`(word, count)\` pairs, lowercase. On a tie — alphabetical order. Split with \`split()\` and strip \`.,!?\` from the ends.`),
      hint: L("Речник за броене, после sorted(d.items(), key=lambda kv: (-kv[1], kv[0]))[:n].", "A dict for counting, then sorted(d.items(), key=lambda kv: (-kv[1], kv[0]))[:n]."),
      starter: py`def top_words(text, n):
    return []

print(top_words('the cat and the hat. The end!', 2))`,
      solution: py`def top_words(text, n):
    counts = {}
    for w in text.lower().split():
        w = w.strip('.,!?')
        if w:
            counts[w] = counts.get(w, 0) + 1
    return sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:n]

print(top_words('the cat and the hat. The end!', 2))`,
      tests: [
        { name: 'top 2', code: py`assert top_words('the cat and the hat. The end!', 2) == [('the', 3), ('and', 1)]` },
        { name: L('кирилица', 'Cyrillic'), code: py`assert top_words('Да, да! Не.', 1) == [('да', 2)]` }
      ]
    },
    {
      stars: 3,
      title: L('Групиране на анаграми', 'Grouping anagrams'),
      task: L(md`Напиши \`group_anagrams(words)\` — групира думите, които са анаграми една на друга. Върни **списък от списъци**: всяка група — в реда на появяване, а групите — по реда на първата си дума.

\`group_anagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\` → \`[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]\``, md`Write \`group_anagrams(words)\` — groups words that are anagrams of each other. Return a **list of lists**: each group in order of appearance, and the groups in the order of their first word.

\`group_anagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\` → \`[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]\``),
      hint: L("Ключ на групата: ''.join(sorted(word)). Речниците пазят реда на вмъкване.", "The group key: ''.join(sorted(word)). Dicts keep insertion order."),
      starter: py`def group_anagrams(words):
    return []

print(group_anagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']))`,
      solution: py`def group_anagrams(words):
    groups = {}
    for w in words:
        groups.setdefault(''.join(sorted(w)), []).append(w)
    return list(groups.values())

print(group_anagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert group_anagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']) == [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]` },
        { name: L('празно', 'empty'), code: py`assert group_anagrams([]) == []` },
        { name: L('кирилица', 'Cyrillic'), code: py`assert group_anagrams(['кот', 'ток', 'кит']) == [['кот', 'ток'], ['кит']]` }
      ]
    }
  ],
  functions: [
    {
      stars: 2,
      title: L('Функция, която прави функции', 'A function that makes functions'),
      task: L(md`Напиши \`make_multiplier(k)\`, която **връща функция**, умножаваща аргумента си по k (затваряне, closure). После \`apply_all(funcs, x)\` — списък с резултатите от всяка функция върху x.

\`triple = make_multiplier(3); triple(7)\` → \`21\``, md`Write \`make_multiplier(k)\` that **returns a function** multiplying its argument by k (a closure). Then \`apply_all(funcs, x)\` — the list of results of each function applied to x.

\`triple = make_multiplier(3); triple(7)\` → \`21\``),
      hint: L('Вътре: def mul(x): return x * k, после return mul (или lambda x: x * k).', 'Inside: def mul(x): return x * k, then return mul (or lambda x: x * k).'),
      starter: py`def make_multiplier(k):
    pass

def apply_all(funcs, x):
    return []

triple = make_multiplier(3)
print(apply_all([make_multiplier(2), triple, abs], -4))`,
      solution: py`def make_multiplier(k):
    def mul(x):
        return x * k
    return mul

def apply_all(funcs, x):
    return [f(x) for f in funcs]

triple = make_multiplier(3)
print(apply_all([make_multiplier(2), triple, abs], -4))`,
      tests: [
        { name: 'triple(7)', code: py`assert make_multiplier(3)(7) == 21 and make_multiplier(0)(5) == 0` },
        { name: 'apply_all', code: py`assert apply_all([make_multiplier(2), make_multiplier(3), abs], -4) == [-8, -12, 4]` }
      ]
    },
    {
      stars: 3,
      title: L('Мемоизация и генератор', 'Memoisation and a generator'),
      task: L(md`1. \`fib_gen()\` — **безкраен генератор** на Фибоначи: 0, 1, 1, 2, 3, 5…
2. \`memo(func)\` — **декоратор**, който запомня резултатите в речник (по аргументите), за да не смята два пъти.

С \`@memo\` рекурсивното \`fib(80)\` трябва да е мигновено.`, md`1. \`fib_gen()\` — an **infinite generator** of Fibonacci numbers: 0, 1, 1, 2, 3, 5…
2. \`memo(func)\` — a **decorator** that remembers results in a dict (keyed by the arguments) so nothing is computed twice.

With \`@memo\`, the recursive \`fib(80)\` must be instant.`),
      hint: L('Генератор: a, b = 0, 1; while True: yield a; a, b = b, a + b. Декоратор: cache = {}; def wrapper(*args): …', 'Generator: a, b = 0, 1; while True: yield a; a, b = b, a + b. Decorator: cache = {}; def wrapper(*args): …'),
      starter: py`def fib_gen():
    yield 0

def memo(func):
    return func

@memo
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

from itertools import islice
print(list(islice(fib_gen(), 10)))
print(fib(30))`,
      solution: py`def fib_gen():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

def memo(func):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

@memo
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

from itertools import islice
print(list(islice(fib_gen(), 10)))
print(fib(80))`,
      tests: [
        { name: 'fib_gen', code: py`from itertools import islice; assert list(islice(fib_gen(), 10)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]` },
        { name: 'fib(80)', code: py`assert fib(80) == 23416728348467685` },
        { name: L('брои извикванията', 'counts calls'), code: py`calls = [0]
@memo
def sq(x):
    calls[0] += 1
    return x * x
sq(4); sq(4); sq(5)
assert calls[0] == 2` }
      ]
    }
  ],
  'modules-files': [
    {
      stars: 2,
      title: L('Броене на редове', 'Counting lines'),
      task: L(md`Напиши \`file_stats(path)\` → речник \`{'lines': ..., 'words': ..., 'chars': ...}\` за текстов файл (като командата \`wc\`). \`chars\` брои всички символи, включително \`\n\`.`, md`Write \`file_stats(path)\` → a dict \`{'lines': ..., 'words': ..., 'chars': ...}\` for a text file (like the \`wc\` command). \`chars\` counts every character, including \`\n\`.`),
      hint: L("text = f.read(); lines = text.count('\\n') или len(text.splitlines()).", "text = f.read(); lines = len(text.splitlines())."),
      starter: py`def file_stats(path):
    return {}

with open('poem.txt', 'w', encoding='utf-8') as f:
    f.write('roses are red\nviolets are blue\n')
print(file_stats('poem.txt'))`,
      solution: py`def file_stats(path):
    with open(path, encoding='utf-8') as f:
        text = f.read()
    return {'lines': len(text.splitlines()), 'words': len(text.split()), 'chars': len(text)}

with open('poem.txt', 'w', encoding='utf-8') as f:
    f.write('roses are red\nviolets are blue\n')
print(file_stats('poem.txt'))`,
      tests: [
        { name: 'poem', code: py`open('p1.txt', 'w', encoding='utf-8').write('roses are red\nviolets are blue\n'); assert file_stats('p1.txt') == {'lines': 2, 'words': 6, 'chars': 31}` },
        { name: L('кирилица', 'Cyrillic'), code: py`open('p2.txt', 'w', encoding='utf-8').write('здрасти свят'); assert file_stats('p2.txt') == {'lines': 1, 'words': 2, 'chars': 12}` }
      ]
    },
    {
      stars: 3,
      title: L('CSV → JSON', 'CSV → JSON'),
      task: L(md`Напиши \`csv_to_json(csv_path, json_path)\`: чете CSV с заглавен ред (\`csv.DictReader\`), превръща колоните, които изглеждат като цели числа, в \`int\`, и записва **списък от речници** в JSON файл. Връща броя записи.`, md`Write \`csv_to_json(csv_path, json_path)\`: read a CSV with a header row (\`csv.DictReader\`), convert columns that look like integers to \`int\`, and write a **list of dicts** to a JSON file. Return the number of records.`),
      hint: L("За всяка стойност: int(v) if v.lstrip('-').isdigit() else v.", "For each value: int(v) if v.lstrip('-').isdigit() else v."),
      starter: py`import csv, json

def csv_to_json(csv_path, json_path):
    return 0

with open('people.csv', 'w', encoding='utf-8', newline='') as f:
    f.write('name,age,city\nAna,31,Sofia\nBob,-2,Oslo\n')
print(csv_to_json('people.csv', 'people.json'))
print(open('people.json', encoding='utf-8').read())`,
      solution: py`import csv, json

def csv_to_json(csv_path, json_path):
    with open(csv_path, encoding='utf-8', newline='') as f:
        rows = [{k: int(v) if v.lstrip('-').isdigit() else v for k, v in row.items()}
                for row in csv.DictReader(f)]
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(rows, f, ensure_ascii=False)
    return len(rows)

with open('people.csv', 'w', encoding='utf-8', newline='') as f:
    f.write('name,age,city\nAna,31,Sofia\nBob,-2,Oslo\n')
print(csv_to_json('people.csv', 'people.json'))
print(open('people.json', encoding='utf-8').read())`,
      tests: [
        { name: L('брой', 'count'), code: py`open('c1.csv', 'w', encoding='utf-8').write('name,age\nAna,31\nBob,40\n'); assert csv_to_json('c1.csv', 'c1.json') == 2` },
        { name: L('съдържание', 'content'), code: py`import json; open('c2.csv', 'w', encoding='utf-8').write('name,age,city\nИва,31,Варна\nBob,-2,Oslo\n'); csv_to_json('c2.csv', 'c2.json'); assert json.load(open('c2.json', encoding='utf-8')) == [{'name': 'Ива', 'age': 31, 'city': 'Варна'}, {'name': 'Bob', 'age': -2, 'city': 'Oslo'}]` }
      ]
    }
  ],
  sorting: [
    {
      stars: 2,
      title: L('Сортиране по няколко ключа', 'Sorting by several keys'),
      task: L(md`Дадени са играчи като \`(име, точки, възраст)\`. Напиши \`ranking(players)\` — сортира по **точки низходящо**, при равни точки — по **възраст възходящо**, после по **име**. Върни само имената.`, md`Players are given as \`(name, points, age)\`. Write \`ranking(players)\` — sort by **points descending**, on equal points by **age ascending**, then by **name**. Return only the names.`),
      hint: L('key=lambda p: (-p[1], p[2], p[0])', 'key=lambda p: (-p[1], p[2], p[0])'),
      starter: py`def ranking(players):
    return []

print(ranking([('Ana', 50, 30), ('Bob', 70, 25), ('Cid', 50, 22), ('Dan', 50, 22)]))`,
      solution: py`def ranking(players):
    return [p[0] for p in sorted(players, key=lambda p: (-p[1], p[2], p[0]))]

print(ranking([('Ana', 50, 30), ('Bob', 70, 25), ('Cid', 50, 22), ('Dan', 50, 22)]))`,
      tests: [
        { name: 'ranking', code: py`assert ranking([('Ana', 50, 30), ('Bob', 70, 25), ('Dan', 50, 22), ('Cid', 50, 22)]) == ['Bob', 'Cid', 'Dan', 'Ana']` },
        { name: L('празно', 'empty'), code: py`assert ranking([]) == []` }
      ]
    },
    {
      stars: 3,
      title: L('Сливане на сортирани списъци', 'Merging sorted lists'),
      task: L(md`Напиши \`merge(a, b)\` — слива два **сортирани** списъка в един сортиран за O(n + m), **без** \`sorted\`/\`.sort\`. После \`merge_sort(lst)\` с нея.`, md`Write \`merge(a, b)\` — merges two **sorted** lists into one sorted list in O(n + m), **without** \`sorted\`/\`.sort\`. Then \`merge_sort(lst)\` using it.`),
      hint: L('Два индекса i, j; добавяй по-малкия елемент; накрая добави остатъците a[i:] + b[j:].', 'Two indices i, j; append the smaller item; finally add the leftovers a[i:] + b[j:].'),
      starter: py`def merge(a, b):
    return a + b

def merge_sort(lst):
    return lst

print(merge([1, 4, 9], [2, 3, 10, 11]))
print(merge_sort([5, 1, 4, 2, 8, 0]))`,
      solution: py`def merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]

def merge_sort(lst):
    if len(lst) <= 1:
        return list(lst)
    mid = len(lst) // 2
    return merge(merge_sort(lst[:mid]), merge_sort(lst[mid:]))

print(merge([1, 4, 9], [2, 3, 10, 11]))
print(merge_sort([5, 1, 4, 2, 8, 0]))`,
      tests: [
        { name: 'merge', code: py`assert merge([1, 4, 9], [2, 3, 10, 11]) == [1, 2, 3, 4, 9, 10, 11] and merge([], [1]) == [1]` },
        { name: 'merge_sort', code: py`import random; r = random.Random(1); xs = [r.randint(-50, 50) for _ in range(200)]; assert merge_sort(xs) == sorted(xs)` },
        { name: L('без вградени', 'no built-ins'), code: py`import re; src = re.sub(r'#.*', '', _source); assert 'sorted(' not in src and '.sort(' not in src` }
      ]
    }
  ],
  oop: [
    {
      stars: 2,
      title: L('Вектор с оператори', 'A vector with operators'),
      task: L(md`Напиши клас \`Vec\` с \`x, y\`, който поддържа \`+\` (\`__add__\`), умножение по число (\`__mul__\`), \`abs()\` (дължина, \`__abs__\`), сравнение \`==\` (\`__eq__\`) и \`repr\` → \`'Vec(1, 2)'\`.`, md`Write a class \`Vec\` with \`x, y\` that supports \`+\` (\`__add__\`), multiplication by a number (\`__mul__\`), \`abs()\` (length, \`__abs__\`), \`==\` (\`__eq__\`) and \`repr\` → \`'Vec(1, 2)'\`.`),
      hint: L('def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)', 'def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)'),
      starter: py`class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y

print(Vec(1, 2))`,
      solution: py`import math

class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, o):
        return Vec(self.x + o.x, self.y + o.y)
    def __mul__(self, k):
        return Vec(self.x * k, self.y * k)
    def __abs__(self):
        return math.hypot(self.x, self.y)
    def __eq__(self, o):
        return isinstance(o, Vec) and (self.x, self.y) == (o.x, o.y)
    def __repr__(self):
        return f'Vec({self.x}, {self.y})'

print(Vec(1, 2) + Vec(3, 4), Vec(1, 2) * 3, abs(Vec(3, 4)))`,
      tests: [
        { name: '+ / *', code: py`assert Vec(1, 2) + Vec(3, 4) == Vec(4, 6) and Vec(1, 2) * 3 == Vec(3, 6)` },
        { name: 'abs', code: py`assert abs(Vec(3, 4)) == 5` },
        { name: 'repr', code: py`assert repr(Vec(1, 2)) == 'Vec(1, 2)'` }
      ]
    },
    {
      stars: 3,
      title: L('Наследяване: банкови сметки', 'Inheritance: bank accounts'),
      task: L(md`1. \`Account(owner, balance=0)\` с \`deposit(x)\` и \`withdraw(x)\`; невалидна сума (≤ 0) или недостиг → \`ValueError\`.
2. \`SavingsAccount(Account)\` с \`rate\` и метод \`add_interest()\`, който добавя \`balance * rate\`.
3. \`CreditAccount(Account)\` с \`limit\` — позволява баланс до \`-limit\` (презапиши \`withdraw\`).`, md`1. \`Account(owner, balance=0)\` with \`deposit(x)\` and \`withdraw(x)\`; an invalid amount (≤ 0) or insufficient funds → \`ValueError\`.
2. \`SavingsAccount(Account)\` with \`rate\` and a method \`add_interest()\` that adds \`balance * rate\`.
3. \`CreditAccount(Account)\` with \`limit\` — allows the balance down to \`-limit\` (override \`withdraw\`).`),
      hint: L('В наследниците: super().__init__(owner, balance). CreditAccount.withdraw проверява balance - x < -limit.', 'In the subclasses: super().__init__(owner, balance). CreditAccount.withdraw checks balance - x < -limit.'),
      starter: py`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

class SavingsAccount(Account):
    pass

class CreditAccount(Account):
    pass`,
      solution: py`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, x):
        if x <= 0:
            raise ValueError('amount must be positive')
        self.balance += x

    def _can_withdraw(self, x):
        return self.balance - x >= 0

    def withdraw(self, x):
        if x <= 0:
            raise ValueError('amount must be positive')
        if not self._can_withdraw(x):
            raise ValueError('insufficient funds')
        self.balance -= x

class SavingsAccount(Account):
    def __init__(self, owner, balance=0, rate=0.02):
        super().__init__(owner, balance)
        self.rate = rate

    def add_interest(self):
        self.balance += self.balance * self.rate

class CreditAccount(Account):
    def __init__(self, owner, balance=0, limit=500):
        super().__init__(owner, balance)
        self.limit = limit

    def withdraw(self, x):
        if x <= 0:
            raise ValueError('amount must be positive')
        if self.balance - x < -self.limit:
            raise ValueError('credit limit exceeded')
        self.balance -= x`,
      tests: [
        { name: 'Account', code: py`a = Account('A', 100); a.deposit(50); a.withdraw(30); assert a.balance == 120
try:
    a.withdraw(1000); assert False, 'ValueError expected'
except ValueError:
    pass` },
        { name: L('невалидна сума', 'invalid amount'), code: py`a = Account('A')
try:
    a.deposit(-5); assert False, 'ValueError expected'
except ValueError:
    pass` },
        { name: 'SavingsAccount', code: py`s = SavingsAccount('S', 1000, rate=0.05); s.add_interest(); assert abs(s.balance - 1050) < 1e-9 and isinstance(s, Account)` },
        { name: 'CreditAccount', code: py`c = CreditAccount('C', 0, limit=200); c.withdraw(150); assert c.balance == -150
try:
    c.withdraw(100); assert False, 'ValueError expected'
except ValueError:
    pass` }
      ]
    }
  ]
}
