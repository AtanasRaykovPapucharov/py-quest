// Ловец на бъгове — кратки пъзели „поправи грешката“.
// Типовете грешки следват McGrath, гл. 1 „Correcting errors“ (синтактични, по време на изпълнение, семантични)
const py = String.raw

export default [
  {
    id: 'b-concat',
    title: 'Сборът, който слепва',
    kind: 'семантична',
    xp: 30,
    story: 'Програмата трябва да събере две числа, въведени от потребителя, но за 8 и 4 отговаря 84.',
    code: py`def add_inputs(a, b):
    # a и b идват от input(), т.е. са низове
    return a + b

print(add_inputs('8', '4'))`,
    fix: py`def add_inputs(a, b):
    return int(a) + int(b)

print(add_inputs('8', '4'))`,
    hint: 'input() връща текст — превърни го в число с int().',
    tests: [
      { name: "add_inputs('8', '4') == 12", code: py`assert add_inputs('8', '4') == 12, f'получих {add_inputs("8", "4")!r}'` },
      { name: "add_inputs('10', '-3') == 7", code: py`assert add_inputs('10', '-3') == 7` }
    ]
  },
  {
    id: 'b-range',
    title: 'Изгубеното число',
    kind: 'семантична (off-by-one)',
    xp: 30,
    story: 'sum_to(n) трябва да събира 1 + 2 + … + n, но винаги пропуска последното число.',
    code: py`def sum_to(n):
    total = 0
    for i in range(1, n):
        total += i
    return total

print(sum_to(10))   # трябва да е 55`,
    fix: py`def sum_to(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

print(sum_to(10))`,
    hint: 'range(a, b) спира ПРЕДИ b.',
    tests: [
      { name: 'sum_to(10) == 55', code: py`assert sum_to(10) == 55, f'получих {sum_to(10)}'` },
      { name: 'sum_to(1) == 1', code: py`assert sum_to(1) == 1` }
    ]
  },
  {
    id: 'b-return-loop',
    title: 'Прибързаният return',
    kind: 'семантична',
    xp: 35,
    story: 'has_negative трябва да провери ЦЕЛИЯ списък за отрицателно число, но гледа само първия елемент.',
    code: py`def has_negative(nums):
    for n in nums:
        if n < 0:
            return True
        else:
            return False

print(has_negative([3, 5, -1]))   # трябва да е True`,
    fix: py`def has_negative(nums):
    for n in nums:
        if n < 0:
            return True
    return False

print(has_negative([3, 5, -1]))`,
    hint: 'return False трябва да е след цикъла — когато сме проверили всичко.',
    tests: [
      { name: '[3, 5, -1] → True', code: py`assert has_negative([3, 5, -1]) is True` },
      { name: '[1, 2] → False', code: py`assert has_negative([1, 2]) is False` },
      { name: '[] → False', code: py`assert has_negative([]) is False` }
    ]
  },
  {
    id: 'b-mutable-default',
    title: 'Призрачният списък',
    kind: 'семантична (капан на Python)',
    xp: 45,
    story: 'Всяко извикване на add_item без списък трябва да започва на чисто, но елементите се натрупват от предишни извиквания!',
    code: py`def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item('ябълка'))
print(add_item('круша'))   # очаквано: ['круша']`,
    fix: py`def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_item('ябълка'))
print(add_item('круша'))`,
    hint: 'Стойността по подразбиране се създава ВЕДНЪЖ. Използвай items=None и създай нов списък вътре.',
    tests: [
      { name: 'нов списък всеки път', code: py`a = add_item('x'); b = add_item('y'); assert b == ['y'], f'получих {b}'` },
      { name: 'с подаден списък', code: py`assert add_item(3, [1, 2]) == [1, 2, 3]` }
    ]
  },
  {
    id: 'b-name',
    title: 'Буквичката',
    kind: 'по време на изпълнение (NameError)',
    xp: 25,
    story: 'Изглежда безобидно, но програмата пада.',
    code: py`def area(width, height):
    result = width * heigth
    return result

print(area(3, 4))`,
    fix: py`def area(width, height):
    result = width * height
    return result

print(area(3, 4))`,
    hint: 'Прочети внимателно имената на променливите.',
    tests: [
      { name: 'area(3, 4) == 12', code: py`assert area(3, 4) == 12` }
    ]
  },
  {
    id: 'b-float',
    title: '0.1 + 0.2',
    kind: 'семантична (числа с плаваща запетая)',
    xp: 40,
    story: 'close_enough(0.1 + 0.2, 0.3) връща False. Компютърът лъже ли?',
    code: py`def close_enough(a, b):
    return a == b

print(0.1 + 0.2)
print(close_enough(0.1 + 0.2, 0.3))`,
    fix: py`import math

def close_enough(a, b):
    return math.isclose(a, b)

print(close_enough(0.1 + 0.2, 0.3))`,
    hint: 'Сравнявай с толеранс: abs(a - b) < 1e-9 или math.isclose(a, b).',
    tests: [
      { name: '0.1 + 0.2 ≈ 0.3', code: py`assert close_enough(0.1 + 0.2, 0.3) is True` },
      { name: '1 ≉ 1.1', code: py`assert close_enough(1, 1.1) is False` }
    ]
  },
  {
    id: 'b-while',
    title: 'Вечният цикъл',
    kind: 'логическа (безкраен цикъл)',
    xp: 40,
    story: 'Обратното броене никога не свършва — пусни го и виж как средата го спира след 12 секунди. После го поправи.',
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
    hint: 'Нещо в цикъла трябва да променя n.',
    tests: [
      { name: 'countdown(3) == [3, 2, 1]', code: py`assert countdown(3) == [3, 2, 1]` },
      { name: 'countdown(0) == []', code: py`assert countdown(0) == []` }
    ]
  },
  {
    id: 'b-integer-div',
    title: 'Средното, което лъже',
    kind: 'семантична',
    xp: 35,
    story: 'Средният резултат от [3, 4] трябва да е 3.5, а функцията казва 3.',
    code: py`def average(values):
    return sum(values) // len(values)

print(average([3, 4]))`,
    fix: py`def average(values):
    return sum(values) / len(values)

print(average([3, 4]))`,
    hint: '// е целочислено деление.',
    tests: [
      { name: 'average([3, 4]) == 3.5', code: py`assert average([3, 4]) == 3.5` },
      { name: 'average([10]) == 10', code: py`assert average([10]) == 10` }
    ]
  },
  {
    id: 'b-index',
    title: 'Извън границите',
    kind: 'по време на изпълнение (IndexError)',
    xp: 30,
    story: 'last_item трябва да върне последния елемент на списък.',
    code: py`def last_item(items):
    return items[len(items)]

print(last_item(['а', 'б', 'в']))`,
    fix: py`def last_item(items):
    return items[-1]

print(last_item(['а', 'б', 'в']))`,
    hint: 'Индексите започват от 0 — последният е len - 1 (или просто -1).',
    tests: [
      { name: "['а','б','в'] → 'в'", code: py`assert last_item(['а', 'б', 'в']) == 'в'` },
      { name: '[7] → 7', code: py`assert last_item([7]) == 7` }
    ]
  },
  {
    id: 'b-scope',
    title: 'Броячът, който не брои',
    kind: 'по време на изпълнение (UnboundLocalError)',
    xp: 45,
    story: 'Искаме click() да увеличава глобалния брояч clicks и да връща новата стойност.',
    code: py`clicks = 0

def click():
    clicks = clicks + 1
    return clicks

click()
print(click())   # очаквано: 2`,
    fix: py`clicks = 0

def click():
    global clicks
    clicks = clicks + 1
    return clicks

click()
print(click())`,
    hint: 'За да промениш глобална променлива вътре във функция, трябва ключовата дума global (McGrath, „Understanding scope“).',
    tests: [
      { name: 'брои', code: py`before = clicks; r = click(); assert r == before + 1 and clicks == r` }
    ]
  }
]
