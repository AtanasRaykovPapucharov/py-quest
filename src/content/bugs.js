// Bug hunt — short "fix the bug" puzzles / Ловец на бъгове
// Error kinds follow McGrath, ch. 1 "Correcting errors" (syntax, runtime, semantic)
import { L, py } from './i18n.js'

export default [
  {
    id: 'b-concat',
    title: L('Сборът, който слепва', 'The sum that glues'),
    kind: L('семантична', 'semantic'),
    xp: 30,
    story: L('Програмата трябва да събере две числа, въведени от потребителя, но за 8 и 4 отговаря 84.', 'The program should add two numbers typed by the user, but for 8 and 4 it answers 84.'),
    code: L(py`def add_inputs(a, b):
    # a и b идват от input(), т.е. са низове
    return a + b

print(add_inputs('8', '4'))`, py`def add_inputs(a, b):
    # a and b come from input(), so they are strings
    return a + b

print(add_inputs('8', '4'))`),
    fix: py`def add_inputs(a, b):
    return int(a) + int(b)

print(add_inputs('8', '4'))`,
    hint: L('input() връща текст — превърни го в число с int().', 'input() returns text — convert it with int().'),
    tests: [
      { name: "add_inputs('8', '4') == 12", code: L(py`assert add_inputs('8', '4') == 12, f'получих {add_inputs("8", "4")!r}'`, py`assert add_inputs('8', '4') == 12, f'got {add_inputs("8", "4")!r}'`) },
      { name: "add_inputs('10', '-3') == 7", code: py`assert add_inputs('10', '-3') == 7` }
    ]
  },
  {
    id: 'b-range',
    title: L('Изгубеното число', 'The lost number'),
    kind: L('семантична (off-by-one)', 'semantic (off-by-one)'),
    xp: 30,
    story: L('sum_to(n) трябва да събира 1 + 2 + … + n, но винаги пропуска последното число.', 'sum_to(n) should add 1 + 2 + … + n, but it always skips the last number.'),
    code: L(py`def sum_to(n):
    total = 0
    for i in range(1, n):
        total += i
    return total

print(sum_to(10))   # трябва да е 55`, py`def sum_to(n):
    total = 0
    for i in range(1, n):
        total += i
    return total

print(sum_to(10))   # should be 55`),
    fix: py`def sum_to(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

print(sum_to(10))`,
    hint: L('range(a, b) спира ПРЕДИ b.', 'range(a, b) stops BEFORE b.'),
    tests: [
      { name: 'sum_to(10) == 55', code: L(py`assert sum_to(10) == 55, f'получих {sum_to(10)}'`, py`assert sum_to(10) == 55, f'got {sum_to(10)}'`) },
      { name: 'sum_to(1) == 1', code: py`assert sum_to(1) == 1` }
    ]
  },
  {
    id: 'b-return-loop',
    title: L('Прибързаният return', 'The hasty return'),
    kind: L('семантична', 'semantic'),
    xp: 35,
    story: L('has_negative трябва да провери ЦЕЛИЯ списък за отрицателно число, но гледа само първия елемент.', 'has_negative should check the WHOLE list for a negative number, but it only looks at the first item.'),
    code: L(py`def has_negative(nums):
    for n in nums:
        if n < 0:
            return True
        else:
            return False

print(has_negative([3, 5, -1]))   # трябва да е True`, py`def has_negative(nums):
    for n in nums:
        if n < 0:
            return True
        else:
            return False

print(has_negative([3, 5, -1]))   # should be True`),
    fix: py`def has_negative(nums):
    for n in nums:
        if n < 0:
            return True
    return False

print(has_negative([3, 5, -1]))`,
    hint: L('return False трябва да е след цикъла — когато сме проверили всичко.', 'return False belongs after the loop — once everything has been checked.'),
    tests: [
      { name: '[3, 5, -1] → True', code: py`assert has_negative([3, 5, -1]) is True` },
      { name: '[1, 2] → False', code: py`assert has_negative([1, 2]) is False` },
      { name: '[] → False', code: py`assert has_negative([]) is False` }
    ]
  },
  {
    id: 'b-mutable-default',
    title: L('Призрачният списък', 'The ghost list'),
    kind: L('семантична (капан на Python)', 'semantic (a Python trap)'),
    xp: 45,
    story: L('Всяко извикване на add_item без списък трябва да започва на чисто, но елементите се натрупват от предишни извиквания!', 'Every call to add_item without a list should start fresh, but items pile up from earlier calls!'),
    code: L(py`def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item('ябълка'))
print(add_item('круша'))   # очаквано: ['круша']`, py`def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item('apple'))
print(add_item('pear'))   # expected: ['pear']`),
    fix: py`def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_item('apple'))
print(add_item('pear'))`,
    hint: L('Стойността по подразбиране се създава ВЕДНЪЖ — при дефинирането на функцията. Използвай items=None и създай нов списък вътре.', 'The default value is created ONCE — when the function is defined. Use items=None and create a new list inside.'),
    tests: [
      { name: L('нов списък всеки път', 'a new list every time'), code: L(py`a = add_item('x'); b = add_item('y'); assert b == ['y'], f'получих {b}'`, py`a = add_item('x'); b = add_item('y'); assert b == ['y'], f'got {b}'`) },
      { name: L('с подаден списък', 'with a given list'), code: py`assert add_item(3, [1, 2]) == [1, 2, 3]` }
    ]
  },
  {
    id: 'b-name',
    title: L('Буквичката', 'One little letter'),
    kind: L('по време на изпълнение (NameError)', 'runtime (NameError)'),
    xp: 25,
    story: L('Изглежда безобидно, но програмата пада.', 'It looks harmless, but the program crashes.'),
    code: py`def area(width, height):
    result = width * heigth
    return result

print(area(3, 4))`,
    fix: py`def area(width, height):
    result = width * height
    return result

print(area(3, 4))`,
    hint: L('Прочети внимателно имената на променливите.', 'Read the variable names carefully.'),
    tests: [
      { name: 'area(3, 4) == 12', code: py`assert area(3, 4) == 12` }
    ]
  },
  {
    id: 'b-float',
    title: '0.1 + 0.2',
    kind: L('семантична (числа с плаваща запетая)', 'semantic (floating point)'),
    xp: 40,
    story: L('close_enough(0.1 + 0.2, 0.3) връща False. Компютърът лъже ли?', 'close_enough(0.1 + 0.2, 0.3) returns False. Is the computer lying?'),
    code: py`def close_enough(a, b):
    return a == b

print(0.1 + 0.2)
print(close_enough(0.1 + 0.2, 0.3))`,
    fix: py`import math

def close_enough(a, b):
    return math.isclose(a, b)

print(close_enough(0.1 + 0.2, 0.3))`,
    hint: L('Сравнявай с толеранс: abs(a - b) < 1e-9 или math.isclose(a, b).', 'Compare with a tolerance: abs(a - b) < 1e-9 or math.isclose(a, b).'),
    tests: [
      { name: '0.1 + 0.2 ≈ 0.3', code: py`assert close_enough(0.1 + 0.2, 0.3) is True` },
      { name: '1 ≉ 1.1', code: py`assert close_enough(1, 1.1) is False` }
    ]
  },
  {
    id: 'b-while',
    title: L('Вечният цикъл', 'The eternal loop'),
    kind: L('логическа (безкраен цикъл)', 'logic (infinite loop)'),
    xp: 40,
    story: L('Обратното броене никога не свършва — пусни го и виж как средата го спира след 12 секунди. После го поправи.', 'The countdown never ends — run it and watch the sandbox stop it after 12 seconds. Then fix it.'),
    code: py`def countdown(n):
    result = []
    while n > 0:
        result.append(n)
    return result

print(countdown(3))`,
    fix: py`def countdown(n):
    result = []
    while n > 0:
        result.append(n)
        n -= 1
    return result

print(countdown(3))`,
    hint: L('Нещо в цикъла трябва да променя n.', 'Something inside the loop must change n.'),
    tests: [
      { name: 'countdown(3) == [3, 2, 1]', code: py`assert countdown(3) == [3, 2, 1]` },
      { name: 'countdown(0) == []', code: py`assert countdown(0) == []` }
    ]
  },
  {
    id: 'b-integer-div',
    title: L('Средното, което лъже', 'The lying average'),
    kind: L('семантична', 'semantic'),
    xp: 35,
    story: L('Средният резултат от [3, 4] трябва да е 3.5, а функцията казва 3.', 'The average of [3, 4] should be 3.5, but the function says 3.'),
    code: py`def average(values):
    return sum(values) // len(values)

print(average([3, 4]))`,
    fix: py`def average(values):
    return sum(values) / len(values)

print(average([3, 4]))`,
    hint: L('// е целочислено деление.', '// is floor division.'),
    tests: [
      { name: 'average([3, 4]) == 3.5', code: py`assert average([3, 4]) == 3.5` },
      { name: 'average([10]) == 10', code: py`assert average([10]) == 10` }
    ]
  },
  {
    id: 'b-index',
    title: L('Извън границите', 'Out of bounds'),
    kind: L('по време на изпълнение (IndexError)', 'runtime (IndexError)'),
    xp: 30,
    story: L('last_item трябва да върне последния елемент на списък.', 'last_item should return the last item of a list.'),
    code: L(py`def last_item(items):
    return items[len(items)]

print(last_item(['а', 'б', 'в']))`, py`def last_item(items):
    return items[len(items)]

print(last_item(['a', 'b', 'c']))`),
    fix: py`def last_item(items):
    return items[-1]

print(last_item(['a', 'b', 'c']))`,
    hint: L('Индексите започват от 0 — последният е len - 1 (или просто -1).', 'Indexes start at 0 — the last one is len - 1 (or simply -1).'),
    tests: [
      { name: "['a','b','c'] → 'c'", code: py`assert last_item(['a', 'b', 'c']) == 'c'` },
      { name: '[7] → 7', code: py`assert last_item([7]) == 7` }
    ]
  },
  {
    id: 'b-scope',
    title: L('Броячът, който не брои', 'The counter that won’t count'),
    kind: L('по време на изпълнение (UnboundLocalError)', 'runtime (UnboundLocalError)'),
    xp: 45,
    story: L('Искаме click() да увеличава глобалния брояч clicks и да връща новата стойност.', 'We want click() to increase the global counter clicks and return the new value.'),
    code: L(py`clicks = 0

def click():
    clicks = clicks + 1
    return clicks

click()
print(click())   # очаквано: 2`, py`clicks = 0

def click():
    clicks = clicks + 1
    return clicks

click()
print(click())   # expected: 2`),
    fix: py`clicks = 0

def click():
    global clicks
    clicks = clicks + 1
    return clicks

click()
print(click())`,
    hint: L('За да промениш глобална променлива вътре във функция, трябва ключовата дума global (McGrath, „Understanding scope“).', 'To change a global variable inside a function you need the global keyword (McGrath, “Understanding scope”).'),
    tests: [
      { name: L('брои', 'counts'), code: py`before = clicks; r = click(); assert r == before + 1 and clicks == r` }
    ]
  }
]
