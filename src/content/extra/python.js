// Extra Python lessons: modules & files, searching & sorting
// Sources: McGrath ch. 5 "Importing modules", ch. 6 (Accessing files … Pickling data);
// Inden ch. 9 "Searching and Sorting", appendix "Quick Start O-Notation"; docs.python.org
import { L, py, md } from '../i18n.js'

export default [
  {
    after: 'functions',
    id: 'modules-files',
    title: L('Модули и файлове', 'Modules and files'),
    emoji: '🗂️',
    xp: 90,
    source: L('McGrath, гл. 5 „Importing modules“ и гл. 6 (Accessing files, Reading and writing files, Pickling data)', 'McGrath, ch. 5 “Importing modules” and ch. 6 (Accessing files, Reading and writing files, Pickling data)'),
    theory: L(md`
Истинските програми не живеят в един файл и не забравят всичко при спиране. **Модулите** разделят кода, а **файловете** пазят данни.

### Модули
Всеки \`.py\` файл е **модул**. С \`import\` използваш код от друг модул:
~~~
import math                 # math.sqrt(16)
from random import randint  # randint(1, 6) — без префикс
import statistics as st     # кратко име: st.mean(...)
~~~
Предпочитай \`import модул\` или \`from модул import име\`; избягвай \`from модул import *\` — не се вижда откъде идват имената и може да се презапишат твои.

### Стандартната библиотека — „батериите са включени“
| Модул | За какво |
|---|---|
| \`math\`, \`random\`, \`statistics\` | числа, случайност, статистика |
| \`datetime\` | дати и часове |
| \`collections\` | \`Counter\`, \`defaultdict\`, \`deque\` |
| \`json\`, \`csv\` | обмен на данни |
| \`pathlib\`, \`os\` | пътища и файлова система |
| \`re\` | регулярни изрази (McGrath: „Matching patterns“) |

Външни пакети (numpy, pandas) се инсталират с \`pip\`; тук се зареждат автоматично при \`import\`.

### \`if __name__ == '__main__':\`
Кодът под това условие се изпълнява само когато файлът е **пуснат директно**, а не когато е **импортиран** от друг модул. Така един файл е едновременно библиотека и програма.

### Файлове
~~~
with open('notes.txt', 'w', encoding='utf-8') as f:
    f.write('ред 1\n')
with open('notes.txt', encoding='utf-8') as f:
    for line in f:              # чете ред по ред
        print(line.strip())
~~~
- Режими: \`'r'\` четене (по подразбиране), \`'w'\` запис (**изтрива** старото съдържание!), \`'a'\` добавяне в края, \`'b'\` двоичен.
- \`with\` **затваря файла автоматично**, дори при грешка — винаги го ползвай.
- Задавай \`encoding='utf-8'\`, иначе кирилицата може да се счупи на някои системи.
- \`f.read()\` чете всичко, \`f.readlines()\` — списък от редове; редовете завършват с \`\n\`, затова \`strip()\`.

### Структурирани данни
- **CSV** — таблици: модулът \`csv\` се грижи за запетаи в стойностите и кавички.
- **JSON** — речници и списъци: \`json.dump(obj, f)\` / \`json.load(f)\`. Четим от хора и от други езици.
- **pickle** (McGrath) записва почти всеки Python обект, но **никога не зареждай pickle от непознат източник** — може да изпълни произволен код.

В PyQuest Python работи в браузъра с **виртуална файлова система** — файловете съществуват, докато страницата е отворена.

### Научи повече
- [Modules (официален урок)](https://docs.python.org/3/tutorial/modules.html)
- [Reading and Writing Files](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)
- [The Python Standard Library](https://docs.python.org/3/library/index.html)
`, md`
Real programs don’t live in one file and don’t forget everything when they stop. **Modules** split code up, and **files** keep data.

### Modules
Every \`.py\` file is a **module**. \`import\` lets you use code from another module:
~~~
import math                 # math.sqrt(16)
from random import randint  # randint(1, 6) — no prefix
import statistics as st     # a short name: st.mean(...)
~~~
Prefer \`import module\` or \`from module import name\`; avoid \`from module import *\` — you can’t see where names come from, and it may overwrite your own.

### The standard library — “batteries included”
| Module | What for |
|---|---|
| \`math\`, \`random\`, \`statistics\` | numbers, randomness, statistics |
| \`datetime\` | dates and times |
| \`collections\` | \`Counter\`, \`defaultdict\`, \`deque\` |
| \`json\`, \`csv\` | exchanging data |
| \`pathlib\`, \`os\` | paths and the file system |
| \`re\` | regular expressions (McGrath: “Matching patterns”) |

Third-party packages (numpy, pandas) are installed with \`pip\`; here they load automatically on \`import\`.

### \`if __name__ == '__main__':\`
Code under this condition runs only when the file is **run directly**, not when it is **imported** by another module. That way one file is both a library and a program.

### Files
~~~
with open('notes.txt', 'w', encoding='utf-8') as f:
    f.write('line 1\n')
with open('notes.txt', encoding='utf-8') as f:
    for line in f:              # reads line by line
        print(line.strip())
~~~
- Modes: \`'r'\` read (default), \`'w'\` write (**erases** the old content!), \`'a'\` append, \`'b'\` binary.
- \`with\` **closes the file automatically**, even on an error — always use it.
- Pass \`encoding='utf-8'\`, or non-English text may break on some systems.
- \`f.read()\` reads everything, \`f.readlines()\` a list of lines; lines end with \`\n\`, hence \`strip()\`.

### Structured data
- **CSV** — tables: the \`csv\` module handles commas inside values and quotes.
- **JSON** — dicts and lists: \`json.dump(obj, f)\` / \`json.load(f)\`. Readable by people and by other languages.
- **pickle** (McGrath) saves almost any Python object, but **never load a pickle from an untrusted source** — it can run arbitrary code.

In PyQuest, Python runs in the browser with a **virtual file system** — files exist while the page is open.

### Learn more
- [Modules (official tutorial)](https://docs.python.org/3/tutorial/modules.html)
- [Reading and Writing Files](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)
- [The Python Standard Library](https://docs.python.org/3/library/index.html)
`),
    example: {
      code: L(py`import json, csv
from datetime import date
from collections import Counter

# текстов файл
with open('diary.txt', 'w', encoding='utf-8') as f:
    f.write(f'{date(2026, 12, 18)}: научих модули\n')
    f.write('утре: файлове\n')
with open('diary.txt', 'a', encoding='utf-8') as f:
    f.write('бонус ред\n')
with open('diary.txt', encoding='utf-8') as f:
    for i, line in enumerate(f, 1):
        print(i, line.strip())

# JSON
hero = {'име': 'Ива', 'ниво': 3, 'умения': ['Python', 'SQL']}
with open('hero.json', 'w', encoding='utf-8') as f:
    json.dump(hero, f, ensure_ascii=False)
with open('hero.json', encoding='utf-8') as f:
    print(json.load(f)['умения'])

# CSV + Counter
with open('votes.csv', 'w', newline='', encoding='utf-8') as f:
    csv.writer(f).writerows([['Ана', 'Python'], ['Боби', 'JS'], ['Ваня', 'Python']])
with open('votes.csv', encoding='utf-8') as f:
    print(Counter(row[1] for row in csv.reader(f)).most_common())`, py`import json, csv
from datetime import date
from collections import Counter

# a text file
with open('diary.txt', 'w', encoding='utf-8') as f:
    f.write(f'{date(2026, 12, 18)}: learned modules\n')
    f.write('tomorrow: files\n')
with open('diary.txt', 'a', encoding='utf-8') as f:
    f.write('bonus line\n')
with open('diary.txt', encoding='utf-8') as f:
    for i, line in enumerate(f, 1):
        print(i, line.strip())

# JSON
hero = {'name': 'Ivy', 'level': 3, 'skills': ['Python', 'SQL']}
with open('hero.json', 'w', encoding='utf-8') as f:
    json.dump(hero, f)
with open('hero.json', encoding='utf-8') as f:
    print(json.load(f)['skills'])

# CSV + Counter
with open('votes.csv', 'w', newline='', encoding='utf-8') as f:
    csv.writer(f).writerows([['Ann', 'Python'], ['Bob', 'JS'], ['Val', 'Python']])
with open('votes.csv', encoding='utf-8') as f:
    print(Counter(row[1] for row in csv.reader(f)).most_common())`)
    },
    quiz: [
      { q: L('Какво прави режимът "w" при open()?', 'What does mode "w" do in open()?'), options: [L('Добавя в края', 'Appends at the end'), L('Изтрива старото съдържание и пише наново', 'Erases the old content and writes anew'), L('Само чете', 'Only reads'), L('Създава папка', 'Creates a folder')], answer: 1, explain: L('За добавяне използвай "a".', 'Use "a" to append.') },
      { q: L('Защо се ползва with open(...) as f?', 'Why use with open(...) as f?'), options: [L('По-бързо е', 'It is faster'), L('Файлът се затваря автоматично, дори при грешка', 'The file closes automatically, even on an error'), L('Задължително е', 'It is mandatory'), L('За да е криптиран', 'To encrypt it')], answer: 1, explain: L('Контекстният мениджър гарантира затварянето.', 'The context manager guarantees closing.') },
      { q: L('Кога се изпълнява кодът под if __name__ == "__main__"?', 'When does code under if __name__ == "__main__" run?'), options: [L('Винаги', 'Always'), L('Само когато файлът е пуснат директно', 'Only when the file is run directly'), L('Само при import', 'Only on import'), L('Никога', 'Never')], answer: 1, explain: L('При import __name__ е името на модула, не "__main__".', 'On import __name__ is the module name, not "__main__".') },
      { q: L('Кое е опасно?', 'Which is dangerous?'), options: [L('json.load от непознат файл', 'json.load from an unknown file'), L('pickle.load от непознат файл', 'pickle.load from an unknown file'), L('csv.reader', 'csv.reader'), L('open(..., "r")', 'open(..., "r")')], answer: 1, explain: L('pickle може да изпълни произволен код при зареждане.', 'pickle can run arbitrary code while loading.') }
    ],
    challenge: {
      task: L(md`Направи малка „таблица с резултати“, която оцелява във файл:

1. \`save_scores(path, scores)\` — записва речника \`{име: точки}\` във файл, по един ред \`име,точки\`, **сортирани по точки низходящо**.
2. \`load_scores(path)\` — чете файла и връща речника обратно, с точките като **int**.

Използвай \`with open(..., encoding='utf-8')\`.`, md`Build a small “high-score table” that survives in a file:

1. \`save_scores(path, scores)\` — writes the dict \`{name: points}\` to a file, one line \`name,points\` each, **sorted by points, highest first**.
2. \`load_scores(path)\` — reads the file and returns the dict, with points as **int**.

Use \`with open(..., encoding='utf-8')\`.`),
      starter: py`def save_scores(path, scores):
    pass

def load_scores(path):
    return {}

save_scores('scores.txt', {'Ana': 120, 'Bob': 300, 'Ivo': 80})
print(open('scores.txt', encoding='utf-8').read())
print(load_scores('scores.txt'))`,
      solution: py`def save_scores(path, scores):
    with open(path, 'w', encoding='utf-8') as f:
        for name, pts in sorted(scores.items(), key=lambda kv: kv[1], reverse=True):
            f.write(f'{name},{pts}\n')

def load_scores(path):
    result = {}
    with open(path, encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line:
                name, pts = line.split(',')
                result[name] = int(pts)
    return result

save_scores('scores.txt', {'Ana': 120, 'Bob': 300, 'Ivo': 80})
print(open('scores.txt', encoding='utf-8').read())
print(load_scores('scores.txt'))`,
      hints: [L("sorted(scores.items(), key=lambda kv: kv[1], reverse=True) дава двойките по точки.", "sorted(scores.items(), key=lambda kv: kv[1], reverse=True) gives the pairs by points."), L("При четене: line.strip().split(',') и int(...).", "When reading: line.strip().split(',') and int(...).")],
      tests: [
        { name: L('ред на редовете', 'line order'), code: py`save_scores('t1.txt', {'a': 1, 'b': 5, 'c': 3}); assert open('t1.txt', encoding='utf-8').read().split() == ['b,5', 'c,3', 'a,1']` },
        { name: L('прочитане обратно', 'round trip'), code: py`d = {'Ана': 120, 'Bob': 300}; save_scores('t2.txt', d); assert load_scores('t2.txt') == d` },
        { name: L('точките са int', 'points are int'), code: py`save_scores('t3.txt', {'x': 7}); assert isinstance(load_scores('t3.txt')['x'], int)` }
      ]
    }
  },
  {
    after: 'modules-files',
    id: 'sorting',
    title: L('Търсене и сортиране', 'Searching and sorting'),
    emoji: '🔍',
    xp: 100,
    source: L('Inden, гл. 9 „Searching and Sorting“ и приложение „Quick Start O-Notation“', 'Inden, ch. 9 “Searching and Sorting” and appendix “Quick Start O-Notation”'),
    theory: L(md`
Търсенето и сортирането са двете най-изучавани задачи в информатиката — и най-добрият начин да разбереш **сложността** на алгоритмите.

### O-нотация (Big O)
Казва как расте броят стъпки, когато данните растат (Inden, приложение):
| Сложност | Име | 1 000 елемента | 1 000 000 елемента |
|---|---|---|---|
| O(1) | константна | 1 | 1 |
| O(log n) | логаритмична | ~10 | ~20 |
| O(n) | линейна | 1 000 | 1 000 000 |
| O(n log n) | „линейно-логаритмична“ | ~10 000 | ~20 000 000 |
| O(n²) | квадратична | 1 000 000 | 10¹² 😱 |

Константите и по-малките членове се пренебрегват: важно е **поведението при големи n**.

### Линейно търсене — O(n)
Проверявай елементите един по един. Работи винаги, дори в несортиран списък. Това прави \`x in lst\` и \`lst.index(x)\`.

### Двоично търсене — O(log n)
Само в **сортиран** списък: погледни средата; ако търсеното е по-малко — продължи в лявата половина, иначе в дясната. Всяка стъпка изхвърля половината — за милион елемента стигат около 20 сравнения. Така търсиш дума в речник. В Python: модулът \`bisect\`.

Внимание за границите: \`lo, hi = 0, len(lst) - 1\`, цикъл \`while lo <= hi\`, средата \`mid = (lo + hi) // 2\`, после \`lo = mid + 1\` или \`hi = mid - 1\`. Грешка с ±1 тук е класически бъг.

### Сортиране чрез вмъкване (insertion sort) — O(n²)
Като подреждане на карти в ръката: вземи следващата карта и я **вмъкни** на мястото ѝ сред вече подредените, премествайки по-големите надясно. Прост, бърз за **малки** или почти сортирани списъци.

### Сортиране чрез сливане (merge sort) — O(n log n)
„Раздели и владей“: раздели списъка наполовина, сортирай всяка половина **рекурсивно**, после **слей** двете сортирани половини. Винаги O(n log n), но иска допълнителна памет.

### Сортирането в Python
\`sorted(lst)\` връща нов списък, \`lst.sort()\` сортира на място. Използват **Timsort** (Тим Питърс, 2002) — хибрид от сливане и вмъкване, O(n log n) и много бърз за реални данни. Сортирането е **стабилно**: равните елементи запазват реда си. С \`key=\` избираш по какво: \`sorted(words, key=len)\`, \`sorted(people, key=lambda p: p['age'], reverse=True)\`.

В реална работа почти винаги ползвай вградените — но да ги напишеш сам веднъж учи на мислене за алгоритми.

### Научи повече
- [Двоично търсене (Wikipedia)](https://en.wikipedia.org/wiki/Binary_search)
- [Sorting HOW TO](https://docs.python.org/3/howto/sorting.html)
- [Big O notation (Wikipedia)](https://en.wikipedia.org/wiki/Big_O_notation)
`, md`
Searching and sorting are the two most studied problems in computer science — and the best way to understand the **complexity** of algorithms.

### O-notation (Big O)
It says how the number of steps grows as the data grows (Inden, appendix):
| Complexity | Name | 1,000 items | 1,000,000 items |
|---|---|---|---|
| O(1) | constant | 1 | 1 |
| O(log n) | logarithmic | ~10 | ~20 |
| O(n) | linear | 1,000 | 1,000,000 |
| O(n log n) | “linearithmic” | ~10,000 | ~20,000,000 |
| O(n²) | quadratic | 1,000,000 | 10¹² 😱 |

Constants and smaller terms are ignored: what matters is the **behaviour for large n**.

### Linear search — O(n)
Check the items one by one. It always works, even on an unsorted list. That is what \`x in lst\` and \`lst.index(x)\` do.

### Binary search — O(log n)
Only on a **sorted** list: look at the middle; if the target is smaller, continue in the left half, otherwise in the right. Each step discards half — for a million items about 20 comparisons suffice. It’s how you look up a word in a dictionary. In Python: the \`bisect\` module.

Watch the boundaries: \`lo, hi = 0, len(lst) - 1\`, loop \`while lo <= hi\`, middle \`mid = (lo + hi) // 2\`, then \`lo = mid + 1\` or \`hi = mid - 1\`. An off-by-one here is a classic bug.

### Insertion sort — O(n²)
Like sorting cards in your hand: take the next card and **insert** it into place among those already sorted, shifting bigger ones to the right. Simple, and fast for **small** or nearly sorted lists.

### Merge sort — O(n log n)
“Divide and conquer”: split the list in half, sort each half **recursively**, then **merge** the two sorted halves. Always O(n log n), but needs extra memory.

### Sorting in Python
\`sorted(lst)\` returns a new list, \`lst.sort()\` sorts in place. Both use **Timsort** (Tim Peters, 2002) — a hybrid of merging and insertion, O(n log n) and very fast on real data. Sorting is **stable**: equal items keep their order. \`key=\` chooses what to sort by: \`sorted(words, key=len)\`, \`sorted(people, key=lambda p: p['age'], reverse=True)\`.

In real work almost always use the built-ins — but writing them once teaches you to think in algorithms.

### Learn more
- [Binary search (Wikipedia)](https://en.wikipedia.org/wiki/Binary_search)
- [Sorting HOW TO](https://docs.python.org/3/howto/sorting.html)
- [Big O notation (Wikipedia)](https://en.wikipedia.org/wiki/Big_O_notation)
`),
    example: {
      code: L(py`import random, time, bisect

def linear_search(lst, x):
    for i, v in enumerate(lst):
        if v == x:
            return i
    return -1

data = sorted(random.sample(range(10_000_000), 200_000))
target = data[-5]

t = time.perf_counter(); linear_search(data, target); t1 = time.perf_counter() - t
t = time.perf_counter(); bisect.bisect_left(data, target); t2 = time.perf_counter() - t
print(f'линейно: {t1*1000:.2f} ms   двоично: {t2*1000:.4f} ms')

def merge_sort(lst):
    if len(lst) <= 1:
        return lst
    mid = len(lst) // 2
    left, right = merge_sort(lst[:mid]), merge_sort(lst[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

print(merge_sort([5, 2, 9, 1, 5, 6]))
people = [('Ана', 30), ('Боби', 25), ('Ваня', 30)]
print(sorted(people, key=lambda p: p[1]))   # стабилно: Ана преди Ваня`, py`import random, time, bisect

def linear_search(lst, x):
    for i, v in enumerate(lst):
        if v == x:
            return i
    return -1

data = sorted(random.sample(range(10_000_000), 200_000))
target = data[-5]

t = time.perf_counter(); linear_search(data, target); t1 = time.perf_counter() - t
t = time.perf_counter(); bisect.bisect_left(data, target); t2 = time.perf_counter() - t
print(f'linear: {t1*1000:.2f} ms   binary: {t2*1000:.4f} ms')

def merge_sort(lst):
    if len(lst) <= 1:
        return lst
    mid = len(lst) // 2
    left, right = merge_sort(lst[:mid]), merge_sort(lst[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

print(merge_sort([5, 2, 9, 1, 5, 6]))
people = [('Ann', 30), ('Bob', 25), ('Val', 30)]
print(sorted(people, key=lambda p: p[1]))   # stable: Ann stays before Val`)
    },
    quiz: [
      { q: L('Колко сравнения прави двоичното търсене за ~1 000 000 елемента?', 'How many comparisons does binary search need for ~1,000,000 items?'), options: ['~20', '~1 000', '~500 000', '~1 000 000'], answer: 0, explain: L('log₂(1 000 000) ≈ 20.', 'log₂(1,000,000) ≈ 20.') },
      { q: L('Какво е задължително условие за двоичното търсене?', 'What is required for binary search?'), options: [L('Списъкът да е сортиран', 'The list must be sorted'), L('Само числа', 'Numbers only'), L('Четен брой елементи', 'An even number of items'), L('Няма условие', 'Nothing')], answer: 0, explain: L('Иначе не знаем в коя половина да продължим.', 'Otherwise we cannot tell which half to keep.') },
      { q: L('Каква е сложността на сортирането чрез вмъкване в най-лошия случай?', 'What is insertion sort’s worst-case complexity?'), options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 3, explain: L('Всеки елемент може да се мести през всички преди него.', 'Each item may shift past all those before it.') },
      { q: L('Какво значи, че сортирането е „стабилно“?', 'What does it mean that a sort is “stable”?'), options: [L('Никога не дава грешка', 'It never fails'), L('Равните елементи запазват реда си', 'Equal items keep their order'), L('Винаги е O(n)', 'It is always O(n)'), L('Не ползва памет', 'It uses no memory')], answer: 1, explain: L('Важно при сортиране по няколко критерия един след друг.', 'Important when sorting by several keys one after another.') }
    ],
    challenge: {
      task: L(md`Напиши **без** \`sorted\`, \`.sort\`, \`bisect\` и \`.index\`:

1. \`binary_search(lst, target)\` — връща индекса на \`target\` в **сортирания** \`lst\` или \`-1\`.
2. \`insertion_sort(lst)\` — връща **нов** сортиран списък (оригиналът не се променя).`, md`Write **without** \`sorted\`, \`.sort\`, \`bisect\` and \`.index\`:

1. \`binary_search(lst, target)\` — returns the index of \`target\` in the **sorted** \`lst\`, or \`-1\`.
2. \`insertion_sort(lst)\` — returns a **new** sorted list (the original is not changed).`),
      starter: py`def binary_search(lst, target):
    lo, hi = 0, len(lst) - 1
    return -1

def insertion_sort(lst):
    result = list(lst)
    return result

print(binary_search([1, 3, 5, 7, 9, 11], 7))
print(insertion_sort([5, 2, 9, 1, 5, 6]))`,
      solution: py`def binary_search(lst, target):
    lo, hi = 0, len(lst) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if lst[mid] == target:
            return mid
        if lst[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

def insertion_sort(lst):
    result = list(lst)
    for i in range(1, len(result)):
        x = result[i]
        j = i - 1
        while j >= 0 and result[j] > x:
            result[j + 1] = result[j]
            j -= 1
        result[j + 1] = x
    return result

print(binary_search([1, 3, 5, 7, 9, 11], 7))
print(insertion_sort([5, 2, 9, 1, 5, 6]))`,
      hints: [L('mid = (lo + hi) // 2; ако lst[mid] < target → lo = mid + 1, иначе hi = mid - 1.', 'mid = (lo + hi) // 2; if lst[mid] < target → lo = mid + 1, else hi = mid - 1.'), L('При вмъкване: запази x = result[i] и мести по-големите надясно, докато намериш мястото му.', 'For insertion: keep x = result[i] and shift bigger items right until you find its place.')],
      tests: [
        { name: 'binary_search 7', code: py`assert binary_search([1, 3, 5, 7, 9, 11], 7) == 3` },
        { name: L('липсващ', 'missing'), code: py`assert binary_search([1, 3, 5], 4) == -1 and binary_search([], 1) == -1` },
        { name: L('краищата', 'edges'), code: py`lst = list(range(0, 100, 3)); assert all(binary_search(lst, v) == i for i, v in enumerate(lst))` },
        { name: 'insertion_sort', code: py`a = [5, 2, 9, 1, 5, 6]; r = insertion_sort(a); assert r == [1, 2, 5, 5, 6, 9] and a == [5, 2, 9, 1, 5, 6]` },
        { name: L('без вградени', 'no built-ins'), code: py`import re; src = re.sub(r"#.*", "", _source); assert 'sorted(' not in src and '.sort(' not in src and 'bisect' not in src and '.index(' not in src` }
      ]
    }
  }
]
