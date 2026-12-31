// Python cheat sheet: short, runnable snippets (each opens in the Playground).
// The code is shared by both languages; titles and notes are bilingual.
import { L, py } from './i18n.js'

export default [
  {
    id: 'basics',
    title: L('Основи', 'Basics'),
    note: L('Променливи, типове, print и f-низове.', 'Variables, types, print and f-strings.'),
    code: py`name = 'Ada'
age = 36
height = 1.65
print(type(name), type(age), type(height))
print(f'{name} is {age} years old, {height:.1f} m')
print(7 // 2, 7 % 2, 2 ** 10)   # integer division, remainder, power`
  },
  {
    id: 'strings',
    title: L('Низове', 'Strings'),
    note: L('Индекси, срезове и най-полезните методи.', 'Indexing, slicing and the most useful methods.'),
    code: py`s = 'Python is fun'
print(s[0], s[-1], s[0:6], s[::-1])
print(s.upper(), s.lower(), s.split())
print(s.replace('fun', 'great'), 'is' in s, len(s))
print('-'.join(['a', 'b', 'c']), '  trim  '.strip())`
  },
  {
    id: 'lists',
    title: L('Списъци', 'Lists'),
    note: L('Добавяне, сортиране и list comprehension.', 'Appending, sorting and list comprehensions.'),
    code: py`nums = [5, 3, 8, 1]
nums.append(7)
nums.sort()
print(nums, nums[1:3], sum(nums), max(nums))
squares = [n * n for n in nums if n % 2 == 1]
print(squares)
for i, n in enumerate(nums):
    print(i, n)`
  },
  {
    id: 'dicts',
    title: L('Речници и множества', 'Dicts and sets'),
    note: L('Ключ → стойност; get с подразбиране; множества без повторения.', 'Key → value; get with a default; sets without duplicates.'),
    code: py`ages = {'Ana': 31, 'Bob': 25}
ages['Cid'] = 40
print(ages.get('Dan', 0), list(ages.keys()))
for name, age in ages.items():
    print(name, age)
counts = {}
for ch in 'banana':
    counts[ch] = counts.get(ch, 0) + 1
print(counts, set('banana'))`
  },
  {
    id: 'flow',
    title: L('Условия и цикли', 'Conditions and loops'),
    note: L('if/elif/else, for с range, while, break.', 'if/elif/else, for with range, while, break.'),
    code: py`for n in range(1, 16):
    if n % 15 == 0:
        print('FizzBuzz')
    elif n % 3 == 0:
        print('Fizz')
    elif n % 5 == 0:
        print('Buzz')
    else:
        print(n)
x = 100
while x > 1:
    x //= 2
print('x =', x)`
  },
  {
    id: 'functions',
    title: L('Функции', 'Functions'),
    note: L('Параметри по подразбиране, *args, lambda, рекурсия.', 'Default parameters, *args, lambda, recursion.'),
    code: py`def greet(name, greeting='Hello'):
    return f'{greeting}, {name}!'

def total(*nums):
    return sum(nums)

def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)

print(greet('Ada'), greet('Bob', 'Hi'))
print(total(1, 2, 3), fact(10))
print(sorted(['bb', 'a', 'ccc'], key=lambda w: len(w)))`
  },
  {
    id: 'classes',
    title: L('Класове', 'Classes'),
    note: L('__init__, методи, наследяване, __repr__.', '__init__, methods, inheritance, __repr__.'),
    code: py`class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return '...'
    def __repr__(self):
        return f'{type(self).__name__}({self.name!r})'

class Dog(Animal):
    def speak(self):
        return 'Woof!'

pets = [Animal('Generic'), Dog('Rex')]
for p in pets:
    print(p, p.speak())`
  },
  {
    id: 'errors',
    title: L('Грешки', 'Errors'),
    note: L('try / except / finally и собствени изключения.', 'try / except / finally and raising exceptions.'),
    code: py`def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return float('inf')
    finally:
        print('checked', a, b)

print(safe_div(1, 2), safe_div(1, 0))
try:
    int('abc')
except ValueError as e:
    print('ValueError:', e)`
  },
  {
    id: 'files',
    title: L('Файлове и JSON', 'Files and JSON'),
    note: L('with open(...) затваря файла сам.', 'with open(...) closes the file for you.'),
    code: py`import json
with open('notes.txt', 'w', encoding='utf-8') as f:
    f.write('line 1\nline 2\n')
with open('notes.txt', encoding='utf-8') as f:
    print([line.strip() for line in f])
data = {'level': 3, 'skills': ['Python', 'SQL']}
text = json.dumps(data)
print(text, json.loads(text)['skills'])`
  },
  {
    id: 'logic',
    title: L('Логика и битове', 'Logic and bits'),
    note: L('and/or/not и побитовите &, |, ^, <<, >>.', 'and/or/not and the bitwise &, |, ^, <<, >>.'),
    code: py`a, b = True, False
print(a and b, a or b, not a, a != b)
x, y = 0b1100, 0b1010
print(bin(x & y), bin(x | y), bin(x ^ y), x << 1, x >> 2)
print(f'{50:08b}', int('110010', 2))`
  },
  {
    id: 'numpy',
    title: L('NumPy', 'NumPy'),
    note: L('Векторни сметки без цикли.', 'Vector maths without loops.'),
    code: py`import numpy as np
a = np.arange(1, 6)
print(a * 2, a ** 2, a.mean(), a.std())
m = np.array([[1, 2], [3, 4]])
print(m @ m, np.linalg.det(m).round(2))
print(np.linspace(0, 1, 5))`
  },
  {
    id: 'pandas',
    title: L('pandas', 'pandas'),
    note: L('Таблица, филтър, групиране.', 'A table, a filter, grouping.'),
    code: py`import pandas as pd
df = pd.DataFrame({'city': ['Sofia', 'Varna', 'Sofia', 'Plovdiv'],
                   'sales': [120, 80, 95, 60]})
print(df[df.sales > 70])
print(df.groupby('city').sales.sum().sort_values(ascending=False))
print(df.describe())`
  },
  {
    id: 'plot',
    title: L('Графика', 'A plot'),
    note: L('matplotlib: графиката се показва под кода.', 'matplotlib: the chart appears under the code.'),
    code: py`import matplotlib.pyplot as plt
import math
xs = [i / 10 for i in range(63)]
plt.plot(xs, [math.sin(x) for x in xs], label='sin')
plt.plot(xs, [math.cos(x) for x in xs], label='cos')
plt.legend(); plt.title('sin & cos')
plt.show()`
  }
]
