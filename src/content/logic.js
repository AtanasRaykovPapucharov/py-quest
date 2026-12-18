// World 0 — Boolean logic / Булева логика
// Sources: M. McGrath "Python in easy steps" (3rd ed., 2025), ch. 2 "Performing operations"
// (Assessing logic, Examining conditions, Setting precedence, Manipulating bits);
// the classic table of the 16 Boolean functions of two variables;
// free: docs.python.org, Wikipedia (Boolean algebra, Truth table, NAND logic, Adder), nand2tetris.org
import { L, py, md } from './i18n.js'

export default {
  id: 'logic',
  title: L('Портата на логиката', 'The Logic Gate'),
  subtitle: L('Свят 0: истина и лъжа, логически операции, таблици, битове', 'World 0: true and false, logic operations, tables, bits'),
  icon: 'toggle_on',
  emoji: '🔌',
  color: '#20c997',
  unlockStars: 0,
  books: ['M. McGrath — Python in easy steps (2025), ch. 2', 'G. Boole — The Laws of Thought (1854)', 'nand2tetris.org — The Elements of Computing Systems', 'docs.python.org — Boolean and bitwise operations'],
  levels: [
    // ───────────────────────────────────────────── 1
    {
      id: 'truth',
      title: L('Истина или лъжа', 'True or false'),
      emoji: '✅',
      xp: 40,
      source: L('McGrath, гл. 2 „Performing operations“ (Comparing values, Assessing logic); Джордж Бул, „The Laws of Thought“ (1854)', 'McGrath, ch. 2 “Performing operations” (Comparing values, Assessing logic); George Boole, “The Laws of Thought” (1854)'),
      theory: L(md`
Добре дошъл в **Свят 0**! Тук няма нужда да знаеш програмиране — ще научиш езика, на който „мисли“ всеки компютър: **логиката на истината и лъжата**.

### Джордж Бул и Клод Шанън
През 1854 г. английският математик **Джордж Бул** (1815–1864) показва, че разсъжденията могат да се смятат като числа — с две стойности: **истина** и **лъжа**. Почти 100 години по-късно, през 1937 г., **Клод Шанън** забелязва, че електрическите ключове (включено/изключено) се подчиняват точно на алгебрата на Бул. Оттогава всеки процесор е изграден от милиарди такива мънички „ключове“ — транзистори.

### Типът bool в Python
В Python истината и лъжата са две стойности от тип \`bool\`: \`True\` и \`False\` (с главна буква!).
~~~
print(True)            # True
print(type(False))     # <class 'bool'>
~~~

### Сравненията дават bool
| Оператор | Значение | Пример | Резултат |
|---|---|---|---|
| \`==\` | равно ли е | \`3 == 3\` | \`True\` |
| \`!=\` | различно ли е | \`3 != 3\` | \`False\` |
| \`<\`, \`>\` | по-малко, по-голямо | \`2 < 5\` | \`True\` |
| \`<=\`, \`>=\` | по-малко или равно… | \`7 >= 8\` | \`False\` |

Внимание: \`=\` **присвоява** стойност, а \`==\` **сравнява**. Python позволява и „верига“: \`13 <= age <= 19\`.

Операторът \`%\` дава остатъка при деление: \`7 % 2\` е \`1\`, затова \`n % 2 == 0\` пита „четно ли е n?“.

### Истина = 1, лъжа = 0
В компютъра истината е **бит 1**, а лъжата — **бит 0**. Python помни това: \`True == 1\` и \`True + True\` е \`2\`.

Всяка стойност може да се превърне в bool с \`bool()\`. **Лъжа** са \`0\`, \`0.0\`, празният текст \`''\`, празният списък \`[]\` и \`None\`; почти всичко останало е **истина**.

### Как работят мисиите тук
Ще получиш **функция** (малка програма с име), например:
~~~
def is_even(n):
    return n % 2 == 0
~~~
\`def\` дава име на функцията, а след \`return\` пишеш **израза**, чиято стойност тя връща. Засега ти трябва само да довършваш реда след \`return\` — повече за функциите ще научиш на Остров Python.

### Научи повече
- [Boolean algebra (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra)
- [Truth Value Testing (docs.python.org)](https://docs.python.org/3/library/stdtypes.html#truth-value-testing)
- [Клод Шанън и „A Symbolic Analysis of Relay and Switching Circuits“](https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits)
`, md`
Welcome to **World 0**! You don’t need to know any programming here — you’ll learn the language every computer “thinks” in: **the logic of true and false**.

### George Boole and Claude Shannon
In 1854 the English mathematician **George Boole** (1815–1864) showed that reasoning can be calculated like numbers — with two values: **true** and **false**. Almost 100 years later, in 1937, **Claude Shannon** noticed that electrical switches (on/off) obey exactly Boole’s algebra. Ever since, every processor has been built from billions of such tiny “switches” — transistors.

### The bool type in Python
In Python true and false are the two values of the type \`bool\`: \`True\` and \`False\` (with a capital letter!).
~~~
print(True)            # True
print(type(False))     # <class 'bool'>
~~~

### Comparisons give a bool
| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`==\` | is it equal | \`3 == 3\` | \`True\` |
| \`!=\` | is it different | \`3 != 3\` | \`False\` |
| \`<\`, \`>\` | less, greater | \`2 < 5\` | \`True\` |
| \`<=\`, \`>=\` | less or equal… | \`7 >= 8\` | \`False\` |

Careful: \`=\` **assigns** a value, while \`==\` **compares**. Python also allows a “chain”: \`13 <= age <= 19\`.

The \`%\` operator gives the remainder of a division: \`7 % 2\` is \`1\`, so \`n % 2 == 0\` asks “is n even?”.

### True = 1, false = 0
Inside a computer true is **bit 1** and false is **bit 0**. Python remembers this: \`True == 1\` and \`True + True\` is \`2\`.

Any value can be turned into a bool with \`bool()\`. **False** are \`0\`, \`0.0\`, the empty text \`''\`, the empty list \`[]\` and \`None\`; almost everything else is **true**.

### How the missions work here
You’ll get a **function** (a small program with a name), for example:
~~~
def is_even(n):
    return n % 2 == 0
~~~
\`def\` names the function, and after \`return\` you write the **expression** whose value it gives back. For now you only need to finish the line after \`return\` — you’ll learn more about functions on Python Island.

### Learn more
- [Boolean algebra (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra)
- [Truth Value Testing (docs.python.org)](https://docs.python.org/3/library/stdtypes.html#truth-value-testing)
- [Claude Shannon and “A Symbolic Analysis of Relay and Switching Circuits”](https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits)
`),
      example: {
        code: L(py`print(3 == 3, 3 != 3, 2 < 5, 7 >= 8)
age = 15
print('тийнейджър?', 13 <= age <= 19)
print('7 четно?', 7 % 2 == 0)

# истина = 1, лъжа = 0
print(True + True, True * 10, False + 5)

# кое е „лъжа“ за bool()?
for value in [0, 42, '', 'текст', [], [0], None]:
    print(repr(value), '→', bool(value))`, py`print(3 == 3, 3 != 3, 2 < 5, 7 >= 8)
age = 15
print('teenager?', 13 <= age <= 19)
print('7 even?', 7 % 2 == 0)

# true = 1, false = 0
print(True + True, True * 10, False + 5)

# what is “false” for bool()?
for value in [0, 42, '', 'text', [], [0], None]:
    print(repr(value), '→', bool(value))`)
      },
      quiz: [
        { q: L('Какво връща 5 > 3?', 'What does 5 > 3 give?'), options: ['True', 'False', '5', '"5 > 3"'], answer: 0, explain: L('Сравненията връщат стойност от тип bool.', 'Comparisons return a bool value.') },
        { q: L('Каква е разликата между = и ==?', 'What is the difference between = and ==?'), options: [L('Няма разлика', 'None'), L('= присвоява, == сравнява', '= assigns, == compares'), L('= сравнява, == присвоява', '= compares, == assigns'), L('== е по-бързо', '== is faster')], answer: 1, explain: L('x = 5 записва 5 в x; x == 5 пита дали x е 5.', 'x = 5 stores 5 in x; x == 5 asks whether x is 5.') },
        { q: L('Колко е True + True в Python?', 'What is True + True in Python?'), options: ['True', '2', L('Грешка', 'An error'), '1'], answer: 1, explain: L('True се държи като 1.', 'True behaves like 1.') },
        { q: L('Кое е „лъжа“ за bool()?', 'Which value is “false” for bool()?'), options: ["'0'", '[0]', "''", '-1'], answer: 2, explain: L("Празният текст е лъжа, а '0' е непразен текст — истина.", "The empty text is false, while '0' is non-empty text — true.") }
      ],
      challenge: {
        task: L(md`Довърши редовете след \`return\`:
1. \`is_teen(age)\` → \`True\`, ако възрастта е от 13 до 19 включително.
2. \`is_even(n)\` → \`True\`, ако n е четно.
3. \`is_empty(text)\` → \`True\`, ако текстът е празен \`''\`.`, md`Finish the lines after \`return\`:
1. \`is_teen(age)\` → \`True\` if the age is from 13 to 19 inclusive.
2. \`is_even(n)\` → \`True\` if n is even.
3. \`is_empty(text)\` → \`True\` if the text is empty \`''\`.`),
        starter: py`def is_teen(age):
    return False

def is_even(n):
    return False

def is_empty(text):
    return False

print(is_teen(15), is_even(10), is_empty(''))`,
        solution: py`def is_teen(age):
    return 13 <= age <= 19

def is_even(n):
    return n % 2 == 0

def is_empty(text):
    return text == ''

print(is_teen(15), is_even(10), is_empty(''))`,
        hints: [L('Верижно сравнение: 13 <= age <= 19.', 'A chained comparison: 13 <= age <= 19.'), L('Четно: остатъкът при деление на 2 е 0 → n % 2 == 0.', 'Even: the remainder when divided by 2 is 0 → n % 2 == 0.')],
        tests: [
          { name: 'is_teen', code: py`assert [is_teen(a) for a in (12, 13, 16, 19, 20)] == [False, True, True, True, False]` },
          { name: 'is_even', code: py`assert [is_even(n) for n in (0, 1, 10, 7, -4)] == [True, False, True, False, True]` },
          { name: 'is_empty', code: py`assert is_empty('') is True and is_empty(' ') is False and is_empty('a') is False` }
        ]
      }
    },
    // ───────────────────────────────────────────── 2
    {
      id: 'gates',
      title: L('И, ИЛИ, НЕ', 'AND, OR, NOT'),
      emoji: '🚦',
      xp: 50,
      source: L('McGrath, гл. 2 (Assessing logic, Examining conditions, Setting precedence)', 'McGrath, ch. 2 (Assessing logic, Examining conditions, Setting precedence)'),
      theory: L(md`
Три операции стигат, за да се построи **всяка** логическа схема. В Python това са думите \`and\`, \`or\` и \`not\` (McGrath, „Assessing logic“).

### and — И (конюнкция)
Истина **само ако и двете** са истина. Като два ключа **последователно**: лампата свети, само ако и двата са включени.
| x | y | x and y |
|---|---|---|
| False | False | False |
| False | True | False |
| True | False | False |
| True | True | **True** |

### or — ИЛИ (дизюнкция)
Истина, ако **поне едното** е истина. Като два ключа **успоредно**.
| x | y | x or y |
|---|---|---|
| False | False | **False** |
| False | True | True |
| True | False | True |
| True | True | True |

### not — НЕ (отрицание)
Обръща стойността: \`not True\` е \`False\`. Хубав трик от McGrath: \`a = not a\` превключва стойността като ключ за лампа.

### Приоритет
\`not\` се изпълнява преди \`and\`, а \`and\` — преди \`or\` (McGrath, „Setting precedence“). Затова
~~~
True or False and False     # True, защото е True or (False and False)
~~~
Когато се съмняваш — **слагай скоби**. Те правят кода и по-ясен.

### Скъсено изчисление (short-circuit)
Python спира веднага щом знае отговора: при \`False and ...\` дясната страна **изобщо не се изчислява**, при \`True or ...\` — също. Така \`x != 0 and 10 / x > 1\` никога не дели на нула.

### Логическите порти
В електрониката \`and\`, \`or\`, \`not\` са **порти** (gates) — схеми от транзистори. Те имат и „отрицателни“ братовчеди: **NAND** (\`not (x and y)\`) и **NOR** (\`not (x or y)\`). В следващия урок ще видиш, че с два входа има точно **16** различни порти.

### Научи повече
- [Boolean Operations (docs.python.org)](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not)
- [Logic gate (Wikipedia)](https://en.wikipedia.org/wiki/Logic_gate)
- [Operator precedence (docs.python.org)](https://docs.python.org/3/reference/expressions.html#operator-precedence)
`, md`
Three operations are enough to build **any** logic circuit. In Python they are the words \`and\`, \`or\` and \`not\` (McGrath, “Assessing logic”).

### and — AND (conjunction)
True **only if both** are true. Like two switches **in series**: the lamp lights only if both are on.
| x | y | x and y |
|---|---|---|
| False | False | False |
| False | True | False |
| True | False | False |
| True | True | **True** |

### or — OR (disjunction)
True if **at least one** is true. Like two switches **in parallel**.
| x | y | x or y |
|---|---|---|
| False | False | **False** |
| False | True | True |
| True | False | True |
| True | True | True |

### not — NOT (negation)
Flips the value: \`not True\` is \`False\`. A nice trick from McGrath: \`a = not a\` toggles the value like a light switch.

### Precedence
\`not\` runs before \`and\`, and \`and\` before \`or\` (McGrath, “Setting precedence”). So
~~~
True or False and False     # True, because it is True or (False and False)
~~~
When in doubt — **add parentheses**. They make the code clearer too.

### Short-circuit evaluation
Python stops as soon as it knows the answer: with \`False and ...\` the right side **is never evaluated**, and the same with \`True or ...\`. So \`x != 0 and 10 / x > 1\` never divides by zero.

### Logic gates
In electronics \`and\`, \`or\`, \`not\` are **gates** — circuits of transistors. They have “negative” cousins: **NAND** (\`not (x and y)\`) and **NOR** (\`not (x or y)\`). In the next lesson you’ll see that with two inputs there are exactly **16** different gates.

### Learn more
- [Boolean Operations (docs.python.org)](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not)
- [Logic gate (Wikipedia)](https://en.wikipedia.org/wiki/Logic_gate)
- [Operator precedence (docs.python.org)](https://docs.python.org/3/reference/expressions.html#operator-precedence)
`),
      example: {
        code: L(py`print('x     y     | and   or    | not x')
for x in [False, True]:
    for y in [False, True]:
        print(f'{x!s:5} {y!s:5} | {x and y!s:5} {x or y!s:5} | {not x}')

# приоритет: not > and > or
print(True or False and False)      # True
print((True or False) and False)    # False

# ключ за лампа
lamp = False
for click in range(4):
    lamp = not lamp
    print('щрак →', 'свети' if lamp else 'не свети')

# скъсено изчисление: делението не се изпълнява
x = 0
print(x != 0 and 10 / x > 1)`, py`print('x     y     | and   or    | not x')
for x in [False, True]:
    for y in [False, True]:
        print(f'{x!s:5} {y!s:5} | {x and y!s:5} {x or y!s:5} | {not x}')

# precedence: not > and > or
print(True or False and False)      # True
print((True or False) and False)    # False

# a light switch
lamp = False
for click in range(4):
    lamp = not lamp
    print('click →', 'on' if lamp else 'off')

# short-circuit: the division never runs
x = 0
print(x != 0 and 10 / x > 1)`)
      },
      quiz: [
        { q: L('Кога x and y е True?', 'When is x and y True?'), options: [L('Когато поне едното е True', 'When at least one is True'), L('Само когато и двете са True', 'Only when both are True'), L('Когато са различни', 'When they differ'), L('Никога', 'Never')], answer: 1, explain: L('Като два ключа последователно.', 'Like two switches in series.') },
        { q: L('Колко е True or False and False?', 'What is True or False and False?'), options: ['True', 'False', L('Грешка', 'An error'), 'None'], answer: 0, explain: L('and е преди or: True or (False and False) = True.', 'and comes before or: True or (False and False) = True.') },
        { q: L('Какво е NAND?', 'What is NAND?'), options: ['not (x or y)', 'not (x and y)', '(not x) and y', 'x and y'], answer: 1, explain: L('„НЕ-И“: отрицание на И.', '“NOT-AND”: the negation of AND.') },
        { q: L('Защо x != 0 and 10 / x > 1 не дава грешка при x = 0?', 'Why doesn’t x != 0 and 10 / x > 1 fail when x = 0?'), options: [L('Python пропуска грешките', 'Python skips errors'), L('Скъсено изчисление: дясната страна не се смята', 'Short-circuit: the right side isn’t evaluated'), L('10 / 0 е 0', '10 / 0 is 0'), L('and е по-силно от /', 'and binds tighter than /')], answer: 1, explain: L('Щом лявата страна е False, отговорът е ясен.', 'Once the left side is False, the answer is known.') }
      ],
      challenge: {
        task: L(md`Влакче в увеселителен парк. Довърши:
1. \`can_ride(height, with_adult)\` → може да се качи, ако е **поне 140 см**, **или** ако е поне 120 см **и** е с възрастен.
2. \`alarm(door_open, armed)\` → алармата пищи, ако вратата е отворена **и** системата е включена.
3. \`nand(x, y)\` → \`not (x and y)\`.`, md`A rollercoaster at a fun fair. Finish:
1. \`can_ride(height, with_adult)\` → can ride if **at least 140 cm**, **or** at least 120 cm **and** with an adult.
2. \`alarm(door_open, armed)\` → the alarm sounds if the door is open **and** the system is armed.
3. \`nand(x, y)\` → \`not (x and y)\`.`),
        starter: py`def can_ride(height, with_adult):
    return False

def alarm(door_open, armed):
    return False

def nand(x, y):
    return False

print(can_ride(130, True), alarm(True, False), nand(True, True))`,
        solution: py`def can_ride(height, with_adult):
    return height >= 140 or (height >= 120 and with_adult)

def alarm(door_open, armed):
    return door_open and armed

def nand(x, y):
    return not (x and y)

print(can_ride(130, True), alarm(True, False), nand(True, True))`,
        hints: [L('height >= 140 or (height >= 120 and with_adult)', 'height >= 140 or (height >= 120 and with_adult)'), L('Скобите в nand са важни: not (x and y).', 'The parentheses in nand matter: not (x and y).')],
        tests: [
          { name: 'can_ride', code: py`assert [can_ride(h, a) for h, a in [(150, False), (130, True), (130, False), (110, True), (140, False)]] == [True, True, False, False, True]` },
          { name: 'alarm', code: py`assert [alarm(d, a) for d in (False, True) for a in (False, True)] == [False, False, False, True]` },
          { name: 'nand', code: py`assert [nand(x, y) for x in (False, True) for y in (False, True)] == [True, True, True, False]` }
        ]
      }
    },
    // ───────────────────────────────────────────── 3
    {
      id: 'truth-tables',
      title: L('16-те функции', 'The 16 functions'),
      emoji: '🧾',
      xp: 60,
      source: L('Класическата таблица на 16-те булеви функции на две променливи; McGrath, гл. 2 (Assessing logic)', 'The classic table of the 16 Boolean functions of two variables; McGrath, ch. 2 (Assessing logic)'),
      theory: L(md`
**Таблицата на истинност** изрежда **всички** възможни входове и изхода за всеки. При два входа x и y има 2 · 2 = **4 реда**: 00, 01, 10, 11.

### Колко различни функции има?
Изходът във всеки от 4-те реда е 0 или 1, значи има 2⁴ = **16** възможни колони — 16 различни логически функции на две променливи. Ето ги всичките. Тук \`·\` е И, \`+\` е ИЛИ, а чертата (x̄) е НЕ:

| Функция | Формула | Python | 00 | 01 | 10 | 11 |
|---|---|---|---|---|---|---|
| Constant 0 (винаги 0) | 0 | \`0\` | 0 | 0 | 0 | 0 |
| And (И) | x · y | \`x and y\` | 0 | 0 | 0 | 1 |
| x And Not y | x · ȳ | \`x and not y\` | 0 | 0 | 1 | 0 |
| x | x | \`x\` | 0 | 0 | 1 | 1 |
| Not x And y | x̄ · y | \`not x and y\` | 0 | 1 | 0 | 0 |
| y | y | \`y\` | 0 | 1 | 0 | 1 |
| Xor (изключващо ИЛИ) | x · ȳ + x̄ · y | \`x != y\` | 0 | 1 | 1 | 0 |
| Or (ИЛИ) | x + y | \`x or y\` | 0 | 1 | 1 | 1 |
| Nor (НЕ-ИЛИ) | ¬(x + y) | \`not (x or y)\` | 1 | 0 | 0 | 0 |
| Equivalence (еквивалентност) | x · y + x̄ · ȳ | \`x == y\` | 1 | 0 | 0 | 1 |
| Not y | ȳ | \`not y\` | 1 | 0 | 1 | 0 |
| If y then x | x + ȳ | \`x or not y\` | 1 | 0 | 1 | 1 |
| Not x | x̄ | \`not x\` | 1 | 1 | 0 | 0 |
| If x then y (импликация) | x̄ + y | \`not x or y\` | 1 | 1 | 0 | 1 |
| Nand (НЕ-И) | ¬(x · y) | \`not (x and y)\` | 1 | 1 | 1 | 0 |
| Constant 1 (винаги 1) | 1 | \`1\` | 1 | 1 | 1 | 1 |

Колоните 00…11 са стойностите на **x y** (x е първата цифра).

### Скритият ред в таблицата
Прочети изходната колона на всеки ред като **двоично число**: Constant 0 = 0000 = **0**, And = 0001 = **1**, Xor = 0110 = **6**, Or = 0111 = **7**, Nand = 1110 = **14**, Constant 1 = 1111 = **15**. Функциите са подредени точно по този номер от 0 до 15!

### Интересни двойки
- Всяка функция има **огледална** на разстояние 15 − номер: And (1) ↔ Nand (14), Or (7) ↔ Nor (8), Xor (6) ↔ Equivalence (9).
- **Импликацията** „ако x, то y“ е лъжа **само** когато x е истина, а y — лъжа. „Ако вали, нося чадър“ не е нарушено, когато не вали.
- **Xor** е „едното или другото, но не и двете“ — в Python за bool просто \`x != y\`.
- Шест от функциите не зависят от двата входа: двете константи и x, y, not x, not y.

### Таблица с Python
\`itertools.product([0, 1], repeat=2)\` дава всички двойки (0, 0), (0, 1), (1, 0), (1, 1). При **n** входа редовете са 2ⁿ, а функциите — 2^(2ⁿ): при 3 входа вече са 256, при 4 — 65 536.

### Научи повече
- [Truth table (Wikipedia)](https://en.wikipedia.org/wiki/Truth_table)
- [itertools.product (docs.python.org)](https://docs.python.org/3/library/itertools.html#itertools.product)
- [Material conditional — импликация (Wikipedia)](https://en.wikipedia.org/wiki/Material_conditional)
`, md`
A **truth table** lists **every** possible input and the output for each. With two inputs x and y there are 2 · 2 = **4 rows**: 00, 01, 10, 11.

### How many different functions are there?
The output in each of the 4 rows is 0 or 1, so there are 2⁴ = **16** possible columns — 16 different logic functions of two variables. Here they all are. \`·\` means AND, \`+\` means OR, and the bar (x̄) means NOT:

| Function | Formula | Python | 00 | 01 | 10 | 11 |
|---|---|---|---|---|---|---|
| Constant 0 | 0 | \`0\` | 0 | 0 | 0 | 0 |
| And | x · y | \`x and y\` | 0 | 0 | 0 | 1 |
| x And Not y | x · ȳ | \`x and not y\` | 0 | 0 | 1 | 0 |
| x | x | \`x\` | 0 | 0 | 1 | 1 |
| Not x And y | x̄ · y | \`not x and y\` | 0 | 1 | 0 | 0 |
| y | y | \`y\` | 0 | 1 | 0 | 1 |
| Xor (exclusive or) | x · ȳ + x̄ · y | \`x != y\` | 0 | 1 | 1 | 0 |
| Or | x + y | \`x or y\` | 0 | 1 | 1 | 1 |
| Nor | ¬(x + y) | \`not (x or y)\` | 1 | 0 | 0 | 0 |
| Equivalence | x · y + x̄ · ȳ | \`x == y\` | 1 | 0 | 0 | 1 |
| Not y | ȳ | \`not y\` | 1 | 0 | 1 | 0 |
| If y then x | x + ȳ | \`x or not y\` | 1 | 0 | 1 | 1 |
| Not x | x̄ | \`not x\` | 1 | 1 | 0 | 0 |
| If x then y (implication) | x̄ + y | \`not x or y\` | 1 | 1 | 0 | 1 |
| Nand | ¬(x · y) | \`not (x and y)\` | 1 | 1 | 1 | 0 |
| Constant 1 | 1 | \`1\` | 1 | 1 | 1 | 1 |

The columns 00…11 are the values of **x y** (x is the first digit).

### The hidden order of the table
Read each row’s output column as a **binary number**: Constant 0 = 0000 = **0**, And = 0001 = **1**, Xor = 0110 = **6**, Or = 0111 = **7**, Nand = 1110 = **14**, Constant 1 = 1111 = **15**. The functions are sorted exactly by this number from 0 to 15!

### Interesting pairs
- Every function has a **mirror** at 15 − its number: And (1) ↔ Nand (14), Or (7) ↔ Nor (8), Xor (6) ↔ Equivalence (9).
- **Implication** “if x then y” is false **only** when x is true and y is false. “If it rains, I carry an umbrella” isn’t broken when it doesn’t rain.
- **Xor** is “one or the other, but not both” — for bools in Python simply \`x != y\`.
- Six of the functions don’t depend on both inputs: the two constants and x, y, not x, not y.

### A table with Python
\`itertools.product([0, 1], repeat=2)\` gives every pair (0, 0), (0, 1), (1, 0), (1, 1). With **n** inputs there are 2ⁿ rows and 2^(2ⁿ) functions: 256 with 3 inputs, 65,536 with 4.

### Learn more
- [Truth table (Wikipedia)](https://en.wikipedia.org/wiki/Truth_table)
- [itertools.product (docs.python.org)](https://docs.python.org/3/library/itertools.html#itertools.product)
- [Material conditional (Wikipedia)](https://en.wikipedia.org/wiki/Material_conditional)
`),
      example: {
        code: L(py`from itertools import product

FUNCTIONS = [
    ('Constant 0',   lambda x, y: 0),
    ('And',          lambda x, y: x and y),
    ('x And Not y',  lambda x, y: x and not y),
    ('x',            lambda x, y: x),
    ('Not x And y',  lambda x, y: not x and y),
    ('y',            lambda x, y: y),
    ('Xor',          lambda x, y: x != y),
    ('Or',           lambda x, y: x or y),
    ('Nor',          lambda x, y: not (x or y)),
    ('Equivalence',  lambda x, y: x == y),
    ('Not y',        lambda x, y: not y),
    ('If y then x',  lambda x, y: x or not y),
    ('Not x',        lambda x, y: not x),
    ('If x then y',  lambda x, y: not x or y),
    ('Nand',         lambda x, y: not (x and y)),
    ('Constant 1',   lambda x, y: 1),
]

rows = list(product([0, 1], repeat=2))
print(f'{"Функция":<14} x: ' + ' '.join(str(x) for x, y in rows))
print(f'{"":<14} y: ' + ' '.join(str(y) for x, y in rows) + '   №')
print('-' * 30)
for name, f in FUNCTIONS:
    column = [int(bool(f(x, y))) for x, y in rows]
    number = int(''.join(map(str, column)), 2)     # колоната като двоично число
    print(f'{name:<14}    ' + ' '.join(map(str, column)) + f'  {number:>3}')`, py`from itertools import product

FUNCTIONS = [
    ('Constant 0',   lambda x, y: 0),
    ('And',          lambda x, y: x and y),
    ('x And Not y',  lambda x, y: x and not y),
    ('x',            lambda x, y: x),
    ('Not x And y',  lambda x, y: not x and y),
    ('y',            lambda x, y: y),
    ('Xor',          lambda x, y: x != y),
    ('Or',           lambda x, y: x or y),
    ('Nor',          lambda x, y: not (x or y)),
    ('Equivalence',  lambda x, y: x == y),
    ('Not y',        lambda x, y: not y),
    ('If y then x',  lambda x, y: x or not y),
    ('Not x',        lambda x, y: not x),
    ('If x then y',  lambda x, y: not x or y),
    ('Nand',         lambda x, y: not (x and y)),
    ('Constant 1',   lambda x, y: 1),
]

rows = list(product([0, 1], repeat=2))
print(f'{"Function":<14} x: ' + ' '.join(str(x) for x, y in rows))
print(f'{"":<14} y: ' + ' '.join(str(y) for x, y in rows) + '   #')
print('-' * 30)
for name, f in FUNCTIONS:
    column = [int(bool(f(x, y))) for x, y in rows]
    number = int(''.join(map(str, column)), 2)     # the column as a binary number
    print(f'{name:<14}    ' + ' '.join(map(str, column)) + f'  {number:>3}')`)
      },
      quiz: [
        { q: L('Колко различни логически функции на две променливи има?', 'How many different logic functions of two variables are there?'), options: ['4', '8', '16', '256'], answer: 2, explain: L('4 реда, всеки 0 или 1: 2⁴ = 16.', '4 rows, each 0 or 1: 2⁴ = 16.') },
        { q: L('Коя функция има колона 0110?', 'Which function has the column 0110?'), options: ['Or', 'Xor', 'Nand', 'Equivalence'], answer: 1, explain: L('Истина, когато входовете са различни.', 'True when the inputs differ.') },
        { q: L('Кога „If x then y“ (импликацията) е лъжа?', 'When is “If x then y” (implication) false?'), options: [L('x = 0, y = 1', 'x = 0, y = 1'), L('x = 1, y = 0', 'x = 1, y = 0'), L('x = 0, y = 0', 'x = 0, y = 0'), L('Никога', 'Never')], answer: 1, explain: L('Само „истина води до лъжа“ нарушава импликацията.', 'Only “true leads to false” breaks an implication.') },
        { q: L('Коя функция е „огледална“ на Or (номер 7)?', 'Which function “mirrors” Or (number 7)?'), options: ['And', 'Nand', 'Nor', 'Xor'], answer: 2, explain: L('15 − 7 = 8 → Nor = not (x or y).', '15 − 7 = 8 → Nor = not (x or y).') }
      ],
      challenge: {
        task: L(md`Напиши:
1. \`truth_table(f)\` → списък с изходите на \`f(x, y)\` като **0/1** за редовете (0, 0), (0, 1), (1, 0), (1, 1).
2. \`function_number(f)\` → номерът на функцията: изходната колона, прочетена като двоично число (And → 1, Xor → 6, Nand → 14).
3. \`function_name(f)\` → името ѝ от списъка \`NAMES\` (той е подреден по номер).`, md`Write:
1. \`truth_table(f)\` → a list of the outputs of \`f(x, y)\` as **0/1** for the rows (0, 0), (0, 1), (1, 0), (1, 1).
2. \`function_number(f)\` → the function’s number: the output column read as a binary number (And → 1, Xor → 6, Nand → 14).
3. \`function_name(f)\` → its name from the \`NAMES\` list (which is sorted by number).`),
        starter: py`from itertools import product

NAMES = ['Constant 0', 'And', 'x And Not y', 'x', 'Not x And y', 'y', 'Xor', 'Or',
         'Nor', 'Equivalence', 'Not y', 'If y then x', 'Not x', 'If x then y', 'Nand', 'Constant 1']

def truth_table(f):
    return [0, 0, 0, 0]

def function_number(f):
    return 0

def function_name(f):
    return NAMES[0]

print(truth_table(lambda x, y: x != y))
print(function_number(lambda x, y: not (x and y)))
print(function_name(lambda x, y: not x or y))`,
        solution: py`from itertools import product

NAMES = ['Constant 0', 'And', 'x And Not y', 'x', 'Not x And y', 'y', 'Xor', 'Or',
         'Nor', 'Equivalence', 'Not y', 'If y then x', 'Not x', 'If x then y', 'Nand', 'Constant 1']

def truth_table(f):
    return [int(bool(f(x, y))) for x, y in product([0, 1], repeat=2)]

def function_number(f):
    return int(''.join(str(b) for b in truth_table(f)), 2)

def function_name(f):
    return NAMES[function_number(f)]

print(truth_table(lambda x, y: x != y))
print(function_number(lambda x, y: not (x and y)))
print(function_name(lambda x, y: not x or y))`,
        hints: [L('[int(bool(f(x, y))) for x, y in product([0, 1], repeat=2)]', '[int(bool(f(x, y))) for x, y in product([0, 1], repeat=2)]'), L("int('0110', 2) превръща двоичен текст в число 6.", "int('0110', 2) turns binary text into the number 6.")],
        tests: [
          { name: 'truth_table', code: py`assert truth_table(lambda x, y: x != y) == [0, 1, 1, 0] and truth_table(lambda x, y: x and y) == [0, 0, 0, 1]` },
          { name: L('0/1, не True/False', '0/1, not True/False'), code: py`assert all(type(v) is int for v in truth_table(lambda x, y: x or y))` },
          { name: 'function_number', code: py`assert [function_number(f) for f in (lambda x, y: 0, lambda x, y: x and y, lambda x, y: x != y, lambda x, y: not (x and y), lambda x, y: 1)] == [0, 1, 6, 14, 15]` },
          { name: 'function_name', code: py`assert function_name(lambda x, y: not x or y) == 'If x then y' and function_name(lambda x, y: x == y) == 'Equivalence' and function_name(lambda x, y: not (x or y)) == 'Nor'` }
        ]
      }
    },
    // ───────────────────────────────────────────── 4
    {
      id: 'laws',
      title: L('Законите на Бул', 'Boole’s laws'),
      emoji: '⚖️',
      xp: 70,
      source: L('Дж. Бул, „The Laws of Thought“ (1854); А. де Морган (1847); McGrath, гл. 2 (Examining conditions)', 'G. Boole, “The Laws of Thought” (1854); A. De Morgan (1847); McGrath, ch. 2 (Examining conditions)'),
      theory: L(md`
Както обикновената алгебра има правила (a + b = b + a), така и **булевата алгебра** има закони. С тях опростяваш условия в кода и схеми в процесора.

### Основните закони
Тук \`·\` е И, \`+\` е ИЛИ, x̄ е НЕ, 0 е лъжа и 1 е истина.
| Закон | За И | За ИЛИ |
|---|---|---|
| Неутрален елемент | x · 1 = x | x + 0 = x |
| Поглъщащ елемент | x · 0 = 0 | x + 1 = 1 |
| Идемпотентност | x · x = x | x + x = x |
| Допълнение | x · x̄ = 0 | x + x̄ = 1 |
| Двойно отрицание | ¬(x̄) = x | |
| Комутативност | x · y = y · x | x + y = y + x |
| Асоциативност | (x · y) · z = x · (y · z) | (x + y) + z = x + (y + z) |
| Дистрибутивност | x · (y + z) = x · y + x · z | x + y · z = (x + y) · (x + z) |
| Поглъщане | x · (x + y) = x | x + x · y = x |

Забележи **двойствеността**: смени · ↔ + и 0 ↔ 1 и получаваш другата колона. А вторият дистрибутивен закон в обикновената алгебра **не важи**!

### Законите на де Морган
Най-полезните в програмирането:
~~~
not (a and b)  ==  (not a) or (not b)
not (a or b)   ==  (not a) and (not b)
~~~
„Не е вярно, че съм гладен **и** уморен“ = „не съм гладен **или** не съм уморен“. Отрицанието „влиза“ в скобите и обръща and ↔ or.

### Доказателство с компютър
Как да провериш, че два израза са равни? Опитай **всички** комбинации на входовете! При n променливи те са 2ⁿ — за 3 са само 8. Това се нарича **пълна индукция** (proof by exhaustion) и е напълно строго доказателство. Ако намериш дори един вход, при който изразите се различават, това е **контрапример**.

### Опростяване в кода
~~~
if not (age < 18 or banned):    # трудно за четене
if age >= 18 and not banned:    # същото, след де Морган
~~~
По-простото условие е по-лесно за проверка и по-трудно за сбъркване.

### Научи повече
- [De Morgan’s laws (Wikipedia)](https://en.wikipedia.org/wiki/De_Morgan%27s_laws)
- [Boolean algebra — Laws (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra#Laws)
- [Karnaugh map — опростяване на схеми](https://en.wikipedia.org/wiki/Karnaugh_map)
`, md`
Just as ordinary algebra has rules (a + b = b + a), **Boolean algebra** has laws. You use them to simplify conditions in code and circuits in a processor.

### The basic laws
Here \`·\` is AND, \`+\` is OR, x̄ is NOT, 0 is false and 1 is true.
| Law | For AND | For OR |
|---|---|---|
| Identity | x · 1 = x | x + 0 = x |
| Annihilator | x · 0 = 0 | x + 1 = 1 |
| Idempotence | x · x = x | x + x = x |
| Complement | x · x̄ = 0 | x + x̄ = 1 |
| Double negation | ¬(x̄) = x | |
| Commutativity | x · y = y · x | x + y = y + x |
| Associativity | (x · y) · z = x · (y · z) | (x + y) + z = x + (y + z) |
| Distributivity | x · (y + z) = x · y + x · z | x + y · z = (x + y) · (x + z) |
| Absorption | x · (x + y) = x | x + x · y = x |

Notice the **duality**: swap · ↔ + and 0 ↔ 1 and you get the other column. And the second distributive law **does not hold** in ordinary algebra!

### De Morgan’s laws
The most useful ones in programming:
~~~
not (a and b)  ==  (not a) or (not b)
not (a or b)   ==  (not a) and (not b)
~~~
“It’s not true that I’m hungry **and** tired” = “I’m not hungry **or** I’m not tired”. The negation “moves inside” the parentheses and flips and ↔ or.

### Proof by computer
How do you check that two expressions are equal? Try **every** combination of inputs! With n variables there are 2ⁿ — just 8 for three. This is called **proof by exhaustion** and it is a fully rigorous proof. If you find even one input where the expressions differ, that is a **counterexample**.

### Simplifying code
~~~
if not (age < 18 or banned):    # hard to read
if age >= 18 and not banned:    # the same, after De Morgan
~~~
A simpler condition is easier to check and harder to get wrong.

### Learn more
- [De Morgan’s laws (Wikipedia)](https://en.wikipedia.org/wiki/De_Morgan%27s_laws)
- [Boolean algebra — Laws (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra#Laws)
- [Karnaugh map — simplifying circuits](https://en.wikipedia.org/wiki/Karnaugh_map)
`),
      example: {
        code: L(py`from itertools import product

def check(name, left, right, n):
    ok = all(left(*v) == right(*v) for v in product([False, True], repeat=n))
    print(f'{"✅" if ok else "❌"} {name}')

check('де Морган 1', lambda a, b: not (a and b), lambda a, b: (not a) or (not b), 2)
check('де Морган 2', lambda a, b: not (a or b), lambda a, b: (not a) and (not b), 2)
check('дистрибутивност (ИЛИ)', lambda x, y, z: x or (y and z), lambda x, y, z: (x or y) and (x or z), 3)
check('поглъщане', lambda x, y: x or (x and y), lambda x, y: x, 2)

# Честа грешка: „отрицанието влиза“, но and не се обръща
check('грешно: not (a and b) == not a and not b',
      lambda a, b: not (a and b), lambda a, b: (not a) and (not b), 2)
for a, b in product([False, True], repeat=2):
    if (not (a and b)) != ((not a) and (not b)):
        print('   контрапример: a =', a, ' b =', b)`, py`from itertools import product

def check(name, left, right, n):
    ok = all(left(*v) == right(*v) for v in product([False, True], repeat=n))
    print(f'{"✅" if ok else "❌"} {name}')

check('De Morgan 1', lambda a, b: not (a and b), lambda a, b: (not a) or (not b), 2)
check('De Morgan 2', lambda a, b: not (a or b), lambda a, b: (not a) and (not b), 2)
check('distributivity (OR)', lambda x, y, z: x or (y and z), lambda x, y, z: (x or y) and (x or z), 3)
check('absorption', lambda x, y: x or (x and y), lambda x, y: x, 2)

# A common mistake: the negation moves in, but and is not flipped
check('wrong: not (a and b) == not a and not b',
      lambda a, b: not (a and b), lambda a, b: (not a) and (not b), 2)
for a, b in product([False, True], repeat=2):
    if (not (a and b)) != ((not a) and (not b)):
        print('   counterexample: a =', a, ' b =', b)`)
      },
      quiz: [
        { q: L('На какво е равно not (a or b)?', 'What is not (a or b) equal to?'), options: ['not a or not b', 'not a and not b', 'a and b', 'not a or b'], answer: 1, explain: L('Де Морган: отрицанието обръща or в and.', 'De Morgan: the negation flips or into and.') },
        { q: L('На какво е равно x or (x and y)?', 'What is x or (x and y) equal to?'), options: ['x', 'y', 'x and y', 'True'], answer: 0, explain: L('Законът за поглъщането.', 'The absorption law.') },
        { q: L('Колко комбинации трябва да провериш за израз с 3 променливи?', 'How many combinations must you check for an expression with 3 variables?'), options: ['3', '6', '8', '9'], answer: 2, explain: '2³ = 8.' },
        { q: L('Колко е x + x̄ (x ИЛИ НЕ x)?', 'What is x + x̄ (x OR NOT x)?'), options: ['0', '1', 'x', 'x̄'], answer: 1, explain: L('Винаги едното е истина — законът за допълнението.', 'One of them is always true — the complement law.') }
      ],
      challenge: {
        task: L(md`Напиши „доказвач“:
1. \`equivalent(f, g, n)\` → \`True\`, ако f и g дават **еднакъв** резултат за всички 2ⁿ комбинации от n входа True/False.
2. \`counterexample(f, g, n)\` → **първата** комбинация (tuple), при която се различават, или \`None\`. Комбинациите обхождай в реда на \`product([False, True], repeat=n)\`.`, md`Write a “prover”:
1. \`equivalent(f, g, n)\` → \`True\` if f and g give the **same** result for all 2ⁿ combinations of n True/False inputs.
2. \`counterexample(f, g, n)\` → the **first** combination (a tuple) where they differ, or \`None\`. Walk the combinations in the order of \`product([False, True], repeat=n)\`.`),
        starter: py`from itertools import product

def equivalent(f, g, n):
    return False

def counterexample(f, g, n):
    return None

print(equivalent(lambda a, b: not (a and b), lambda a, b: not a or not b, 2))
print(counterexample(lambda a, b: not (a and b), lambda a, b: not a and not b, 2))`,
        solution: py`from itertools import product

def equivalent(f, g, n):
    return counterexample(f, g, n) is None

def counterexample(f, g, n):
    for v in product([False, True], repeat=n):
        if bool(f(*v)) != bool(g(*v)):
            return v
    return None

print(equivalent(lambda a, b: not (a and b), lambda a, b: not a or not b, 2))
print(counterexample(lambda a, b: not (a and b), lambda a, b: not a and not b, 2))`,
        hints: [L('for v in product([False, True], repeat=n): … f(*v) подава всички входове.', 'for v in product([False, True], repeat=n): … f(*v) passes all the inputs.'), L('equivalent може просто да провери дали counterexample(...) is None.', 'equivalent can simply check whether counterexample(...) is None.')],
        tests: [
          { name: L('де Морган', 'De Morgan'), code: py`assert equivalent(lambda a, b: not (a and b), lambda a, b: not a or not b, 2) and equivalent(lambda a, b: not (a or b), lambda a, b: not a and not b, 2)` },
          { name: L('дистрибутивност', 'distributivity'), code: py`assert equivalent(lambda x, y, z: x or (y and z), lambda x, y, z: (x or y) and (x or z), 3)` },
          { name: L('контрапример', 'counterexample'), code: py`assert counterexample(lambda a, b: not (a and b), lambda a, b: not a and not b, 2) == (False, True)` },
          { name: L('еднакви → None', 'equal → None'), code: py`assert counterexample(lambda x: x, lambda x: not not x, 1) is None and not equivalent(lambda x, y: x, lambda x, y: y, 2)` }
        ]
      }
    },
    // ───────────────────────────────────────────── 5
    {
      id: 'bits',
      title: L('Битове и байтове', 'Bits and bytes'),
      emoji: '💾',
      xp: 80,
      source: L('McGrath, гл. 2 „Performing operations“ (Manipulating bits)', 'McGrath, ch. 2 “Performing operations” (Manipulating bits)'),
      theory: L(md`
Всяко число в компютъра е редица от **битове** — нули и единици. Логическите операции могат да работят върху **всички битове наведнъж** — това са **побитовите** (bitwise) оператори.

### Двоични числа
Байтът има 8 бита; всеки бит отдясно наляво носи стойност 1, 2, 4, 8, 16, 32, 64, 128 (McGrath, „Manipulating bits“):
| Бит | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Стойност | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 50 = | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |

50 = 32 + 16 + 2. Най-десният бит е **най-младшият** (LSB), най-левият — **най-старшият** (MSB). В Python: \`bin(50)\` → \`'0b110010'\`, \`0b110010\` е числото 50, а \`int('110010', 2)\` → 50.

### Побитовите оператори
Те прилагат И, ИЛИ, XOR **бит по бит** на двете числа:
- \`a & b\` — И: 1 само където и двата бита са 1. \`0b1010 & 0b1100\` → \`0b1000\`
- \`a | b\` — ИЛИ: 1 където поне единият е 1. \`0b1010 | 0b0101\` → \`0b1111\`
- \`a ^ b\` — XOR: 1 където битовете са различни. \`0b1010 ^ 0b0100\` → \`0b1110\`
- \`~a\` — НЕ: обръща всички битове; в Python \`~a\` е \`-a - 1\`
- \`a << k\` — измества наляво с k (умножава по 2ᵏ): \`0b0010 << 2\` → \`0b1000\`
- \`a >> k\` — измества надясно (цяло деление на 2ᵏ): \`0b1000 >> 2\` → \`0b0010\`

Не бъркай \`and\` (за цели стойности истина/лъжа) с \`&\` (за всеки бит)!

### Маски: работа с един бит
**Маската** \`1 << k\` има единица само на позиция k (броим от 0 отдясно):
~~~
(n >> k) & 1        # прочети бит k
n | (1 << k)        # вдигни бит k  (направи го 1)
n & ~(1 << k)       # свали бит k   (направи го 0)
n ^ (1 << k)        # обърни бит k
~~~
Така работят правата за файлове в Linux: четене = 4, запис = 2, изпълнение = 1, и \`rw-\` = 4 | 2 = 6.

### Трикове с XOR
- \`x ^ x == 0\` и \`x ^ 0 == x\`, затова два пъти XOR с един и същ ключ връща оригинала — основата на много шифри.
- Размяна без трета променлива (McGrath): \`a = a ^ b; b = a ^ b; a = a ^ b\`.

### Научи повече
- [Bitwise Operations on Integer Types (docs.python.org)](https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types)
- [Bitwise operation (Wikipedia)](https://en.wikipedia.org/wiki/Bitwise_operation)
- [Binary number (Wikipedia)](https://en.wikipedia.org/wiki/Binary_number)
`, md`
Every number in a computer is a row of **bits** — zeros and ones. Logic operations can work on **all the bits at once** — these are the **bitwise** operators.

### Binary numbers
A byte has 8 bits; from right to left each bit is worth 1, 2, 4, 8, 16, 32, 64, 128 (McGrath, “Manipulating bits”):
| Bit | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 50 = | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |

50 = 32 + 16 + 2. The rightmost bit is the **least significant** (LSB), the leftmost the **most significant** (MSB). In Python: \`bin(50)\` → \`'0b110010'\`, \`0b110010\` is the number 50, and \`int('110010', 2)\` → 50.

### The bitwise operators
They apply AND, OR, XOR **bit by bit** to the two numbers:
- \`a & b\` — AND: 1 only where both bits are 1. \`0b1010 & 0b1100\` → \`0b1000\`
- \`a | b\` — OR: 1 where at least one is 1. \`0b1010 | 0b0101\` → \`0b1111\`
- \`a ^ b\` — XOR: 1 where the bits differ. \`0b1010 ^ 0b0100\` → \`0b1110\`
- \`~a\` — NOT: flips every bit; in Python \`~a\` is \`-a - 1\`
- \`a << k\` — shift left by k (multiplies by 2ᵏ): \`0b0010 << 2\` → \`0b1000\`
- \`a >> k\` — shift right (integer division by 2ᵏ): \`0b1000 >> 2\` → \`0b0010\`

Don’t confuse \`and\` (for whole true/false values) with \`&\` (for each bit)!

### Masks: working with one bit
The **mask** \`1 << k\` has a one only at position k (counting from 0 on the right):
~~~
(n >> k) & 1        # read bit k
n | (1 << k)        # set bit k    (make it 1)
n & ~(1 << k)       # clear bit k  (make it 0)
n ^ (1 << k)        # flip bit k
~~~
That’s how file permissions work in Linux: read = 4, write = 2, execute = 1, and \`rw-\` = 4 | 2 = 6.

### XOR tricks
- \`x ^ x == 0\` and \`x ^ 0 == x\`, so XOR-ing twice with the same key gives back the original — the basis of many ciphers.
- Swapping without a third variable (McGrath): \`a = a ^ b; b = a ^ b; a = a ^ b\`.

### Learn more
- [Bitwise Operations on Integer Types (docs.python.org)](https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types)
- [Bitwise operation (Wikipedia)](https://en.wikipedia.org/wiki/Bitwise_operation)
- [Binary number (Wikipedia)](https://en.wikipedia.org/wiki/Binary_number)
`),
      example: {
        code: L(py`a, b = 0b1010, 0b1100
print(f'a     = {a:04b}  ({a})')
print(f'b     = {b:04b}  ({b})')
print(f'a & b = {a & b:04b}')
print(f'a | b = {a | b:04b}')
print(f'a ^ b = {a ^ b:04b}')
print(f'a << 2 = {a << 2:b}, a >> 1 = {a >> 1:b}')
print('~a =', ~a, '(в Python ~a = -a - 1)')

print(bin(50), int('110010', 2), 0b110010)

# права за файл: r = 4, w = 2, x = 1
R, W, X = 4, 2, 1
perm = R | W
print('може ли запис?', bool(perm & W), '| изпълнение?', bool(perm & X))

# размяна с XOR (McGrath)
x, y = 10, 5
x = x ^ y; y = x ^ y; x = x ^ y
print('след размяната:', x, y)`, py`a, b = 0b1010, 0b1100
print(f'a     = {a:04b}  ({a})')
print(f'b     = {b:04b}  ({b})')
print(f'a & b = {a & b:04b}')
print(f'a | b = {a | b:04b}')
print(f'a ^ b = {a ^ b:04b}')
print(f'a << 2 = {a << 2:b}, a >> 1 = {a >> 1:b}')
print('~a =', ~a, '(in Python ~a = -a - 1)')

print(bin(50), int('110010', 2), 0b110010)

# file permissions: r = 4, w = 2, x = 1
R, W, X = 4, 2, 1
perm = R | W
print('can write?', bool(perm & W), '| execute?', bool(perm & X))

# swapping with XOR (McGrath)
x, y = 10, 5
x = x ^ y; y = x ^ y; x = x ^ y
print('after the swap:', x, y)`)
      },
      quiz: [
        { q: L('Колко е 0b1010 & 0b0110?', 'What is 0b1010 & 0b0110?'), options: ['0b0010', '0b1110', '0b1100', '0b0000'], answer: 0, explain: L('Само бит 1 е 1 и в двете числа.', 'Only bit 1 is set in both numbers.') },
        { q: L('Какво прави n << 3?', 'What does n << 3 do?'), options: [L('Дели на 8', 'Divides by 8'), L('Умножава по 8', 'Multiplies by 8'), L('Добавя 3', 'Adds 3'), L('Обръща 3 бита', 'Flips 3 bits')], answer: 1, explain: L('Изместване наляво с k = умножение по 2ᵏ.', 'Shifting left by k = multiplying by 2ᵏ.') },
        { q: L('Как се чете бит k на числото n?', 'How do you read bit k of n?'), options: ['n & k', '(n >> k) & 1', 'n | (1 << k)', 'n ^ k'], answer: 1, explain: L('Измести бита най-вдясно и вземи само него.', 'Shift the bit to the far right and keep only it.') },
        { q: L('Колко е x ^ x?', 'What is x ^ x?'), options: ['x', '0', '1', '2x'], answer: 1, explain: L('Еднаквите битове дават 0 при XOR.', 'Equal bits give 0 under XOR.') }
      ],
      challenge: {
        task: L(md`Напиши, използвайки побитови оператори (позициите се броят от 0 отдясно):
1. \`get_bit(n, k)\` → 0 или 1.
2. \`set_bit(n, k)\` → n с бит k = 1.
3. \`clear_bit(n, k)\` → n с бит k = 0.
4. \`count_ones(n)\` → колко единици има в двоичния запис на n ≥ 0 — **без** \`bin\`, \`format\` и \`bit_count\`: проверявай най-младшия бит и измествай надясно.`, md`Write, using bitwise operators (positions count from 0 on the right):
1. \`get_bit(n, k)\` → 0 or 1.
2. \`set_bit(n, k)\` → n with bit k = 1.
3. \`clear_bit(n, k)\` → n with bit k = 0.
4. \`count_ones(n)\` → how many ones the binary form of n ≥ 0 has — **without** \`bin\`, \`format\` or \`bit_count\`: check the lowest bit and shift right.`),
        starter: py`def get_bit(n, k):
    return 0

def set_bit(n, k):
    return n

def clear_bit(n, k):
    return n

def count_ones(n):
    count = 0
    return count

print(get_bit(0b1010, 1), set_bit(0b1010, 0), clear_bit(0b1010, 3), count_ones(50))`,
        solution: py`def get_bit(n, k):
    return (n >> k) & 1

def set_bit(n, k):
    return n | (1 << k)

def clear_bit(n, k):
    return n & ~(1 << k)

def count_ones(n):
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count

print(get_bit(0b1010, 1), set_bit(0b1010, 0), clear_bit(0b1010, 3), count_ones(50))`,
        hints: [L('Маската за бит k е 1 << k.', 'The mask for bit k is 1 << k.'), L('count_ones: while n: count += n & 1; n >>= 1', 'count_ones: while n: count += n & 1; n >>= 1')],
        tests: [
          { name: 'get_bit', code: py`assert [get_bit(0b1010, k) for k in range(4)] == [0, 1, 0, 1]` },
          { name: 'set / clear', code: py`assert set_bit(0b1010, 0) == 0b1011 and set_bit(0b1010, 1) == 0b1010 and clear_bit(0b1010, 3) == 0b0010 and clear_bit(0b1010, 0) == 0b1010` },
          { name: 'count_ones', code: py`assert count_ones(50) == 3 and count_ones(0) == 0 and count_ones(255) == 8 and count_ones(2 ** 40) == 1` },
          { name: L('без bin()', 'no bin()'), code: py`import re; src = re.sub(r'#.*', '', _source); assert 'bin(' not in src and 'format(' not in src and 'bit_count' not in src` }
        ]
      }
    },
    // ───────────────────────────────────────────── 6 BOSS
    {
      id: 'adder',
      title: L('БОС: Компютър от NAND', 'BOSS: A computer made of NAND'),
      emoji: '🖥️',
      boss: true,
      xp: 150,
      source: L('nand2tetris (N. Nisan, S. Schocken — „The Elements of Computing Systems“), гл. 1–2; Х. Шефер (1913); McGrath, гл. 2 (Manipulating bits)', 'nand2tetris (N. Nisan, S. Schocken — “The Elements of Computing Systems”), ch. 1–2; H. Sheffer (1913); McGrath, ch. 2 (Manipulating bits)'),
      theory: L(md`
### Една порта, за да ги управлява всичките
През 1913 г. Хенри Шефер доказва нещо удивително: **NAND** сама стига, за да се построи **всяка** от 16-те функции (Чарлз Пърс го е забелязал още ок. 1880 г.). Затова NAND се нарича **универсална** порта, а в чиповете е и евтина за направа.
~~~
NOT(a)    = NAND(a, a)
AND(a, b) = NOT(NAND(a, b))
OR(a, b)  = NAND(NOT(a), NOT(b))          ← де Морган!
XOR(a, b) = AND(OR(a, b), NAND(a, b))
~~~
Курсът **nand2tetris** тръгва точно оттук и стига до работещ компютър и игра Тетрис — всичко построено от NAND.

### Как компютърът събира
Събирането на двоични числа е като на ръка, но с цифри 0 и 1: 1 + 1 = 10 → пишеш 0, **пренасяш** 1.

**Полусуматор** (half adder) събира два бита:
| a | b | сума | пренос |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Познаваш ли колоните? **Сумата е XOR**, а **преносът е AND**!

**Пълен суматор** (full adder) събира три бита — a, b и преноса c от предишната позиция:
~~~
s1, c1 = half_adder(a, b)
s,  c2 = half_adder(s1, c)
carry  = OR(c1, c2)
~~~

### Суматор с пренос по веригата
За n-битови числа нареди n пълни суматора: преносът от всеки отива във входа на следващия (ripple-carry adder). Ако битовете са в списък **от най-младшия** нататък — \`[1, 0, 1]\` е 1 + 4 = 5 — просто вървиш по списъка отляво надясно. Резултатът има n + 1 бита (последният е крайният пренос).

Точно такава схема (само по-бърза) има в **АЛУ-то** (аритметично-логическото устройство) на всеки процесор. Изваждането е събиране с **допълнителен код**, умножението — събиране и измествания. Всичко е логика.

### Научи повече
- [nand2tetris.org — From NAND to Tetris](https://www.nand2tetris.org/)
- [NAND logic (Wikipedia)](https://en.wikipedia.org/wiki/NAND_logic)
- [Adder (electronics) (Wikipedia)](https://en.wikipedia.org/wiki/Adder_(electronics))
`, md`
### One gate to rule them all
In 1913 Henry Sheffer proved something remarkable: **NAND** alone is enough to build **every one** of the 16 functions (Charles Peirce had noticed it around 1880). That’s why NAND is called a **universal** gate — and in chips it’s also cheap to make.
~~~
NOT(a)    = NAND(a, a)
AND(a, b) = NOT(NAND(a, b))
OR(a, b)  = NAND(NOT(a), NOT(b))          ← De Morgan!
XOR(a, b) = AND(OR(a, b), NAND(a, b))
~~~
The **nand2tetris** course starts exactly here and ends with a working computer running Tetris — all built from NAND.

### How a computer adds
Adding binary numbers is like adding by hand, but with the digits 0 and 1: 1 + 1 = 10 → write 0, **carry** 1.

A **half adder** adds two bits:
| a | b | sum | carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Recognise the columns? **The sum is XOR** and **the carry is AND**!

A **full adder** adds three bits — a, b and the carry c from the previous position:
~~~
s1, c1 = half_adder(a, b)
s,  c2 = half_adder(s1, c)
carry  = OR(c1, c2)
~~~

### The ripple-carry adder
For n-bit numbers, chain n full adders: each one’s carry goes into the next one’s input (a ripple-carry adder). If the bits are in a list **from the least significant** onward — \`[1, 0, 1]\` is 1 + 4 = 5 — you simply walk the list from left to right. The result has n + 1 bits (the last is the final carry).

Exactly this kind of circuit (just faster) sits in the **ALU** (arithmetic logic unit) of every processor. Subtraction is addition with **two’s complement**, multiplication is additions and shifts. It’s all logic.

### Learn more
- [nand2tetris.org — From NAND to Tetris](https://www.nand2tetris.org/)
- [NAND logic (Wikipedia)](https://en.wikipedia.org/wiki/NAND_logic)
- [Adder (electronics) (Wikipedia)](https://en.wikipedia.org/wiki/Adder_(electronics))
`),
      example: {
        code: L(py`def nand(a, b):
    return 1 - a * b          # единствената „истинска“ порта

def NOT(a):     return nand(a, a)
def AND(a, b):  return NOT(nand(a, b))
def OR(a, b):   return nand(NOT(a), NOT(b))

print('a b | NOT a  AND  OR  NAND')
for a in (0, 1):
    for b in (0, 1):
        print(f'{a} {b} |   {NOT(a)}     {AND(a, b)}    {OR(a, b)}    {nand(a, b)}')

# колко NAND-а използва всяка порта?
count = 0
def counted_nand(a, b):
    global count
    count += 1
    return 1 - a * b
def OR2(a, b):
    return counted_nand(counted_nand(a, a), counted_nand(b, b))
OR2(1, 0)
print('OR =', count, 'NAND порти')

# 6 + 7 на ръка, в двоична система (най-младшият бит първи)
x = [0, 1, 1, 0]    # 6
y = [1, 1, 1, 0]    # 7
print('6 =', x[::-1], ' 7 =', y[::-1], ' → сума трябва да е', bin(13))`, py`def nand(a, b):
    return 1 - a * b          # the only “real” gate

def NOT(a):     return nand(a, a)
def AND(a, b):  return NOT(nand(a, b))
def OR(a, b):   return nand(NOT(a), NOT(b))

print('a b | NOT a  AND  OR  NAND')
for a in (0, 1):
    for b in (0, 1):
        print(f'{a} {b} |   {NOT(a)}     {AND(a, b)}    {OR(a, b)}    {nand(a, b)}')

# how many NANDs does a gate use?
count = 0
def counted_nand(a, b):
    global count
    count += 1
    return 1 - a * b
def OR2(a, b):
    return counted_nand(counted_nand(a, a), counted_nand(b, b))
OR2(1, 0)
print('OR =', count, 'NAND gates')

# 6 + 7 by hand, in binary (least significant bit first)
x = [0, 1, 1, 0]    # 6
y = [1, 1, 1, 0]    # 7
print('6 =', x[::-1], ' 7 =', y[::-1], ' → the sum should be', bin(13))`)
      },
      quiz: [
        { q: L('Защо NAND се нарича универсална порта?', 'Why is NAND called a universal gate?'), options: [L('Най-бърза е', 'It’s the fastest'), L('С нея може да се построи всяка логическа функция', 'Every logic function can be built from it'), L('Има три входа', 'It has three inputs'), L('Ползва се навсякъде по света', 'It’s used all over the world')], answer: 1, explain: L('Шефер, 1913: NOT, AND, OR, … — всичко от NAND.', 'Sheffer, 1913: NOT, AND, OR, … — everything from NAND.') },
        { q: L('Как се прави NOT от NAND?', 'How do you make NOT from NAND?'), options: ['NAND(a, 0)', 'NAND(a, a)', 'NAND(NAND(a, a), a)', L('Невъзможно е', 'It’s impossible')], answer: 1, explain: L('NAND(a, a) = not (a and a) = not a.', 'NAND(a, a) = not (a and a) = not a.') },
        { q: L('Коя функция е „сумата“ в полусуматора?', 'Which function is the “sum” of a half adder?'), options: ['AND', 'OR', 'XOR', 'NAND'], answer: 2, explain: L('1 + 1 = 10: сумата е 0, т.е. XOR; преносът е AND.', '1 + 1 = 10: the sum is 0, i.e. XOR; the carry is AND.') },
        { q: L('Колко бита има сумата на две 8-битови числа?', 'How many bits does the sum of two 8-bit numbers have?'), options: ['8', '9', '16', '7'], answer: 1, explain: L('255 + 255 = 510 изисква 9 бита — последният е преносът.', '255 + 255 = 510 needs 9 bits — the last one is the carry.') }
      ],
      challenge: {
        task: L(md`Построй суматор **само от NAND**! Функцията \`nand(a, b)\` е дадена (за битове 0/1).
1. \`NOT\`, \`AND\`, \`OR\`, \`XOR\` — само чрез извиквания на \`nand\` (и на вече построените порти).
2. \`full_adder(a, b, c)\` → \`(сума, пренос)\`.
3. \`add(x, y)\` → сумата на два списъка от битове с еднаква дължина n (**най-младшият бит първи**) като списък от n + 1 бита.

В твоя код (извън \`nand\`) са **забранени** \`and\`, \`or\`, \`not\`, \`&\`, \`|\`, \`^\` и \`!=\`.`, md`Build an adder **from NAND only**! The function \`nand(a, b)\` is given (for bits 0/1).
1. \`NOT\`, \`AND\`, \`OR\`, \`XOR\` — only by calling \`nand\` (and the gates you’ve already built).
2. \`full_adder(a, b, c)\` → \`(sum, carry)\`.
3. \`add(x, y)\` → the sum of two bit lists of the same length n (**least significant bit first**) as a list of n + 1 bits.

In your code (outside \`nand\`) \`and\`, \`or\`, \`not\`, \`&\`, \`|\`, \`^\` and \`!=\` are **forbidden**.`),
        starter: py`def nand(a, b):
    return 1 - a * b

def NOT(a):
    return 0

def AND(a, b):
    return 0

def OR(a, b):
    return 0

def XOR(a, b):
    return 0

def full_adder(a, b, c):
    return 0, 0

def add(x, y):
    result = []
    carry = 0
    return result

print(add([0, 1, 1, 0], [1, 1, 1, 0]))   # 6 + 7 = 13 → [1, 0, 1, 1, 0]`,
        solution: py`def nand(a, b):
    return 1 - a * b

def NOT(a):
    return nand(a, a)

def AND(a, b):
    return NOT(nand(a, b))

def OR(a, b):
    return nand(NOT(a), NOT(b))

def XOR(a, b):
    return AND(OR(a, b), nand(a, b))

def full_adder(a, b, c):
    s1 = XOR(a, b)
    s = XOR(s1, c)
    carry = OR(AND(a, b), AND(s1, c))
    return s, carry

def add(x, y):
    result = []
    carry = 0
    for a, b in zip(x, y):
        s, carry = full_adder(a, b, carry)
        result.append(s)
    result.append(carry)
    return result

print(add([0, 1, 1, 0], [1, 1, 1, 0]))   # 6 + 7 = 13 → [1, 0, 1, 1, 0]`,
        hints: [L('NOT(a) = nand(a, a); AND = NOT(nand(a, b)); OR = nand(NOT(a), NOT(b)).', 'NOT(a) = nand(a, a); AND = NOT(nand(a, b)); OR = nand(NOT(a), NOT(b)).'), L('XOR(a, b) = AND(OR(a, b), nand(a, b)).', 'XOR(a, b) = AND(OR(a, b), nand(a, b)).'), L('full_adder: s1 = XOR(a, b); сума = XOR(s1, c); пренос = OR(AND(a, b), AND(s1, c)). В add: for a, b in zip(x, y), а накрая добави последния пренос.', 'full_adder: s1 = XOR(a, b); sum = XOR(s1, c); carry = OR(AND(a, b), AND(s1, c)). In add: for a, b in zip(x, y), then append the last carry.')],
        tests: [
          { name: L('портите', 'the gates'), code: py`B = [(0, 0), (0, 1), (1, 0), (1, 1)]
assert [NOT(0), NOT(1)] == [1, 0]
assert [AND(a, b) for a, b in B] == [0, 0, 0, 1] and [OR(a, b) for a, b in B] == [0, 1, 1, 1] and [XOR(a, b) for a, b in B] == [0, 1, 1, 0]` },
          { name: 'full_adder', code: py`from itertools import product
assert all(full_adder(a, b, c) == ((a + b + c) % 2, (a + b + c) // 2) for a, b, c in product((0, 1), repeat=3))` },
          { name: '6 + 7', code: py`assert add([0, 1, 1, 0], [1, 1, 1, 0]) == [1, 0, 1, 1, 0]` },
          { name: L('всички 4-битови', 'all 4-bit sums'), code: py`bits = lambda n, w: [(n >> i) % 2 for i in range(w)]
val = lambda bs: sum(b * 2 ** i for i, b in enumerate(bs))
assert all(val(add(bits(p, 4), bits(q, 4))) == p + q for p in range(16) for q in range(16))` },
          { name: L('само NAND', 'NAND only'), code: py`import re
lines = _source.split('\n')
body = [l for i, l in enumerate(lines) if not (l.startswith('def nand') or (i > 0 and lines[i - 1].startswith('def nand')))]
src = re.sub(r'#.*', '', '\n'.join(body))
bad = [w for w in ('and', 'or', 'not') if re.search(r'\b' + w + r'\b', src)] + [s for s in ('&', '|', '^', '!=') if s in src]
assert not bad, bad` }
        ]
      }
    }
  ]
}
