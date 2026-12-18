// Свят 4 — Анализ на данни
// Източници: B. Tuckfield „Dive Into Data Science“ (2023); K. Dale „Data Visualization with Python and JavaScript“ (2023);
// B. Rayfield „Applied Math with Python“ (2026, гл. 2, 3, 7)
const py = String.raw

export default {
  id: 'data',
  title: 'Градът на данните',
  subtitle: 'Статистика, pandas, корелация, регресия, A/B тестове',
  icon: 'insights',
  emoji: '📊',
  color: '#3ddc97',
  unlockStars: 18,
  books: ['B. Tuckfield — Dive Into Data Science (2023)', 'K. Dale — Data Visualization with Python and JavaScript (2023)', 'B. Rayfield — Applied Math with Python (2026)'],
  levels: [
    {
      id: 'stats',
      title: 'Първият ден като CEO',
      emoji: '🧑‍💼',
      xp: 70,
      source: 'Tuckfield, гл. 1 „Exploratory Data Analysis“ (Summary Statistics)',
      theory: `
Tuckfield започва с ролевата игра: ти си **новият CEO** и трябва бързо да разбереш данните на компанията. Първата стъпка е **проучвателният анализ (EDA)**.

**Обобщаващи статистики:**
- **средно** (mean) — сбор / брой; чувствително към екстремни стойности
- **медиана** — средната стойност след сортиране; устойчива на „извънредни“ (outliers)
- **min / max / обхват**
- **стандартно отклонение** — колко са разпръснати данните около средното

\`\`\`
σ = √( Σ(xᵢ - x̄)² / n )      (за извадка се дели на n - 1)
\`\`\`

Модулът \`statistics\` ги има готови: \`mean, median, stdev, pstdev\`. Но ще ги направим и сами — така се разбират.
`,
      example: {
        code: py`import statistics as st

salaries = [2100, 2300, 2250, 2400, 2200, 9800]   # единият е директорът :)
print('Средно :', round(st.mean(salaries), 1))
print('Медиана:', st.median(salaries))
print('σ      :', round(st.pstdev(salaries), 1))

no_boss = salaries[:-1]
print('Без outlier — средно:', st.mean(no_boss), 'медиана:', st.median(no_boss))

# Подмножества: дневни и нощни данни (като при Tuckfield)
hours = [8, 13, 21, 23, 2, 10, 22, 4]
rides = [120, 180, 60, 30, 10, 150, 45, 8]
night = [r for h, r in zip(hours, rides) if h >= 20 or h < 6]
print('Средно нощем:', st.mean(night), ' денем:', st.mean([r for r in rides if r not in night]))`
      },
      quiz: [
        { q: 'Коя статистика е най-устойчива на една огромна стойност?', options: ['Средно', 'Медиана', 'Максимум', 'Обхват'], answer: 1, explain: 'Медианата зависи само от средата на сортирания списък.' },
        { q: 'Каква е медианата на [3, 1, 7, 5]?', options: ['4', '5', '3', '16'], answer: 0, explain: 'Сортирано: 1, 3, 5, 7 → (3 + 5) / 2 = 4.' },
        { q: 'Какво измерва стандартното отклонение?', options: ['Средната стойност', 'Разсейването около средното', 'Броя стойности', 'Корелацията'], answer: 1, explain: 'Голямо σ = данните са разпръснати.' }
      ],
      challenge: {
        task: `Напиши \`summary(values)\`, която **без** модула \`statistics\` връща речник:
\`{'mean': ..., 'median': ..., 'min': ..., 'max': ..., 'std': ...}\`

- \`std\` е стандартното отклонение на **популацията** (дели на n).
- медианата при четен брой е средното на двете средни числа.`,
        starter: py`import math

def summary(values):
    n = len(values)
    s = sorted(values)
    return {'mean': 0, 'median': 0, 'min': 0, 'max': 0, 'std': 0}

print(summary([2, 4, 4, 4, 5, 5, 7, 9]))`,
        solution: py`import math

def summary(values):
    n = len(values)
    s = sorted(values)
    mean = sum(values) / n
    if n % 2 == 1:
        median = s[n // 2]
    else:
        median = (s[n // 2 - 1] + s[n // 2]) / 2
    std = math.sqrt(sum((x - mean) ** 2 for x in values) / n)
    return {'mean': mean, 'median': median, 'min': s[0], 'max': s[-1], 'std': std}

print(summary([2, 4, 4, 4, 5, 5, 7, 9]))`,
        hints: ['Медиана: при нечетно n → s[n // 2].', 'std = math.sqrt(sum((x - mean) ** 2 for x in values) / n)'],
        tests: [
          { name: 'класически пример', code: py`r = summary([2, 4, 4, 4, 5, 5, 7, 9]); assert r['mean'] == 5 and r['median'] == 4.5 and r['std'] == 2, f'получих {r}'` },
          { name: 'min/max', code: py`r = summary([3, -1, 8]); assert r['min'] == -1 and r['max'] == 8 and r['median'] == 3` },
          { name: 'без statistics', code: py`import sys; assert 'statistics' not in globals(), 'реши без модула statistics'` }
        ]
      }
    },
    {
      id: 'pandas',
      title: 'Пандите на данните',
      emoji: '🐼',
      xp: 90,
      source: 'Rayfield, гл. 2 „Data Manipulation Basics with Pandas“; Dale, гл. 2–3 (Cleaning & Exploring with pandas)',
      theory: `
**pandas** е „Excel на стероиди“ в Python. Основният обект е **DataFrame** — таблица с именувани колони.

- \`pd.read_csv(файл)\` — чете CSV (тук ще четем от текст с \`io.StringIO\`)
- \`df.head()\`, \`df.info()\`, \`df.describe()\` — първи поглед
- \`df['колона']\` — една колона (Series); \`df[df['цена'] > 10]\` — **филтър**
- \`df['общо'] = df['брой'] * df['цена']\` — нова колона
- \`df.groupby('град')['общо'].sum()\` — **групиране и агрегиране**
- \`df.dropna()\` / \`df.fillna(0)\` — липсващи стойности (Dale: „чистенето е 80% от работата“)
- \`df.sort_values('общо', ascending=False)\`

⏳ Първото пускане зарежда pandas — няколко секунди.
`,
      example: {
        code: py`import io
import pandas as pd

csv = """град,продукт,брой,цена
София,кафе,120,2.5
Пловдив,кафе,80,2.2
София,чай,40,1.8
Варна,кафе,95,2.4
Пловдив,чай,,1.7
Варна,чай,30,1.9"""

df = pd.read_csv(io.StringIO(csv))
print(df)
print('\nЛипсващи:', df['брой'].isna().sum())
df = df.fillna({'брой': 0})
df['оборот'] = df['брой'] * df['цена']
print(df.groupby('град')['оборот'].sum().sort_values(ascending=False))
print('\nСамо кафе над 90 бр.:')
print(df[(df['продукт'] == 'кафе') & (df['брой'] > 90)])`
      },
      quiz: [
        { q: 'Какво връща df.groupby("град")["оборот"].sum()?', options: ['Число', 'Сума на оборота за всеки град', 'Броя редове', 'Грешка'], answer: 1, explain: 'Групира по град и сумира колоната.' },
        { q: 'Как филтрираш редовете с цена > 10?', options: ["df.filter(10)", "df[df['цена'] > 10]", "df.where('цена>10')", "df['цена' > 10]"], answer: 1, explain: 'Булева маска в квадратни скоби.' },
        { q: 'Какво прави fillna(0)?', options: ['Трие празните редове', 'Заменя липсващите стойности с 0', 'Сортира', 'Нищо'], answer: 1, explain: 'NaN → 0.' }
      ],
      challenge: {
        task: `Дадени са продажби в CSV. Напиши \`top_city(csv_text)\`, която:
1. чете данните с pandas
2. попълва липсващия \`брой\` с 0
3. смята \`оборот = брой * цена\`
4. връща **името на града** с най-голям общ оборот (низ).`,
        starter: py`import io
import pandas as pd

def top_city(csv_text):
    df = pd.read_csv(io.StringIO(csv_text))
    return ''

data = """град,брой,цена
София,10,2
Варна,30,1
София,5,2
Бургас,,5
Варна,1,1"""
print(top_city(data))`,
        solution: py`import io
import pandas as pd

def top_city(csv_text):
    df = pd.read_csv(io.StringIO(csv_text))
    df = df.fillna({'брой': 0})
    df['оборот'] = df['брой'] * df['цена']
    return str(df.groupby('град')['оборот'].sum().idxmax())

data = """град,брой,цена
София,10,2
Варна,30,1
София,5,2
Бургас,,5
Варна,1,1"""
print(top_city(data))`,
        hints: ["df.groupby('град')['оборот'].sum() дава сумите.", '.idxmax() връща етикета (града) с максимална стойност.'],
        tests: [
          { name: 'Варна печели', code: py`r = top_city(data); assert r == 'Варна', f'получих {r!r}'` },
          { name: 'друг набор', code: py`assert top_city("град,брой,цена\nА,1,100\nБ,50,1\nА,,3") == 'А'` },
          { name: 'връща низ', code: py`assert isinstance(top_city(data), str)` }
        ]
      }
    },
    {
      id: 'correlation',
      title: 'Тайните връзки',
      emoji: '🔗',
      xp: 90,
      source: 'Tuckfield, гл. 1 „Exploring Correlations“, „Creating Heat Maps“',
      theory: `
**Корелацията на Пирсън** r показва колко **линейно** са свързани две величини:
- \`r ≈ +1\` — силна положителна връзка (едното расте → и другото)
- \`r ≈ -1\` — силна отрицателна
- \`r ≈ 0\` — няма линейна връзка

\`\`\`
r = Σ(xᵢ - x̄)(yᵢ - ȳ) / √( Σ(xᵢ - x̄)² · Σ(yᵢ - ȳ)² )
\`\`\`

⚠️ **Корелация ≠ причинност!** Продажбите на сладолед корелират с удавянията — но причината е лятото.

С pandas: \`df.corr()\` дава цялата матрица, а **топлинна карта (heat map)** я прави видима с един поглед.
`,
      example: {
        code: py`import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
temp = rng.uniform(10, 35, 60)
icecream = 20 * temp + rng.normal(0, 60, 60)
umbrellas = 300 - 6 * temp + rng.normal(0, 30, 60)
noise = rng.normal(0, 1, 60)

M = np.corrcoef([temp, icecream, umbrellas, noise])
labels = ['темп.', 'сладолед', 'чадъри', 'шум']
print(np.round(M, 2))

plt.imshow(M, cmap='coolwarm', vmin=-1, vmax=1)
plt.xticks(range(4), labels); plt.yticks(range(4), labels)
for i in range(4):
    for j in range(4):
        plt.text(j, i, f'{M[i, j]:.2f}', ha='center', va='center')
plt.colorbar(); plt.title('Корелационна топлинна карта')
plt.show()`
      },
      quiz: [
        { q: 'r = -0.95 означава…', options: ['Няма връзка', 'Силна отрицателна линейна връзка', 'Слаба положителна', 'Грешка в данните'], answer: 1, explain: 'Близо до -1: когато едното расте, другото намалява.' },
        { q: 'Силна корелация доказва ли причинност?', options: ['Да, винаги', 'Не', 'Само при r = 1', 'Само с pandas'], answer: 1, explain: 'Може да има трета, скрита причина.' },
        { q: 'В какви граници е r на Пирсън?', options: ['0 до 1', '-1 до 1', '0 до 100', 'без граници'], answer: 1, explain: 'От -1 до +1.' }
      ],
      challenge: {
        task: `Напиши \`pearson(x, y)\` **без** NumPy — по формулата от теорията.

\`pearson([1, 2, 3], [2, 4, 6])\` → \`1.0\`
\`pearson([1, 2, 3], [3, 2, 1])\` → \`-1.0\``,
        starter: py`import math

def pearson(x, y):
    n = len(x)
    mx = sum(x) / n
    my = sum(y) / n
    return 0.0

print(pearson([1, 2, 3], [2, 4, 6]))`,
        solution: py`import math

def pearson(x, y):
    n = len(x)
    mx = sum(x) / n
    my = sum(y) / n
    cov = sum((a - mx) * (b - my) for a, b in zip(x, y))
    sx = math.sqrt(sum((a - mx) ** 2 for a in x))
    sy = math.sqrt(sum((b - my) ** 2 for b in y))
    return cov / (sx * sy)

print(pearson([1, 2, 3], [2, 4, 6]))`,
        hints: ['Числител: сбор от (a - mx) * (b - my) за двойките от zip(x, y).', 'Знаменател: √(Σ(a-mx)²) · √(Σ(b-my)²).'],
        tests: [
          { name: 'перфектно +', code: py`assert abs(pearson([1, 2, 3], [2, 4, 6]) - 1) < 1e-12` },
          { name: 'перфектно −', code: py`assert abs(pearson([1, 2, 3], [3, 2, 1]) + 1) < 1e-12` },
          { name: 'реални данни', code: py`r = pearson([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]); assert abs(r - 0.8) < 1e-12, f'получих {r}'` }
        ]
      }
    },
    {
      id: 'regression',
      title: 'Оракулът на регресията',
      emoji: '🔮',
      xp: 100,
      source: 'Tuckfield, гл. 2 „Forecasting“ (Linear Regression, Error Measurements)',
      theory: `
**Линейната регресия** прекарва права \`y = m·x + b\` през облак от точки така, че **сборът от квадратите на грешките** да е минимален (метод на най-малките квадрати).

\`\`\`
m = Σ(xᵢ - x̄)(yᵢ - ȳ) / Σ(xᵢ - x̄)²
b = ȳ - m·x̄
\`\`\`

С правата можем да **прогнозираме** бъдещето (Tuckfield прогнозира търсенето на клиенти).

**Мерки за грешка:**
- **MAE** — средна абсолютна грешка
- **RMSE** — корен от средния квадрат на грешката (наказва големите грешки повече)

В NumPy: \`np.polyfit(x, y, 1)\` връща \`[m, b]\`. Със степен 2, 3… — полиномна регресия (внимавай с **преобучение**!).
`,
      example: {
        code: py`import numpy as np
import matplotlib.pyplot as plt

months = np.arange(1, 13)
demand = np.array([30, 34, 33, 40, 44, 43, 50, 55, 53, 60, 63, 66])

m, b = np.polyfit(months, demand, 1)
pred = m * months + b
rmse = np.sqrt(np.mean((demand - pred) ** 2))
print(f'y = {m:.2f}·x + {b:.2f},  RMSE = {rmse:.2f}')
print('Прогноза за месец 15:', round(m * 15 + b, 1))

future = np.arange(1, 16)
plt.scatter(months, demand, label='данни')
plt.plot(future, m * future + b, 'r--', label='регресия')
plt.legend(); plt.xlabel('месец'); plt.ylabel('търсене')
plt.title('Прогноза на търсенето')
plt.show()`
      },
      quiz: [
        { q: 'Какво минимизира методът на най-малките квадрати?', options: ['Сбора от грешките', 'Сбора от квадратите на грешките', 'Максималната грешка', 'Наклона'], answer: 1, explain: 'Оттам и името.' },
        { q: 'Какво връща np.polyfit(x, y, 1)?', options: ['[b, m]', '[m, b]', 'r', 'RMSE'], answer: 1, explain: 'Коефициенти от най-високата степен надолу: наклон, после пресечна точка.' },
        { q: 'Коя мярка наказва повече големите грешки?', options: ['MAE', 'RMSE', 'Медиана', 'Обхват'], answer: 1, explain: 'Квадратът усилва големите отклонения.' }
      ],
      challenge: {
        task: `Напиши:
1. \`fit_line(x, y)\` → кортеж \`(m, b)\` по формулите на най-малките квадрати (без NumPy).
2. \`rmse(x, y, m, b)\` → средноквадратичната грешка на правата.

\`fit_line([1, 2, 3, 4], [3, 5, 7, 9])\` → \`(2.0, 1.0)\``,
        starter: py`import math

def fit_line(x, y):
    return (0.0, 0.0)

def rmse(x, y, m, b):
    return 0.0

m, b = fit_line([1, 2, 3, 4], [3, 5, 7, 9])
print(m, b, rmse([1, 2, 3, 4], [3, 5, 7, 9], m, b))`,
        solution: py`import math

def fit_line(x, y):
    n = len(x)
    mx, my = sum(x) / n, sum(y) / n
    m = sum((a - mx) * (c - my) for a, c in zip(x, y)) / sum((a - mx) ** 2 for a in x)
    b = my - m * mx
    return (m, b)

def rmse(x, y, m, b):
    return math.sqrt(sum((c - (m * a + b)) ** 2 for a, c in zip(x, y)) / len(x))

m, b = fit_line([1, 2, 3, 4], [3, 5, 7, 9])
print(m, b, rmse([1, 2, 3, 4], [3, 5, 7, 9], m, b))`,
        hints: ['m = Σ(x-x̄)(y-ȳ) / Σ(x-x̄)²; b = ȳ - m·x̄', 'rmse = √(Σ(y - (m·x + b))² / n)'],
        tests: [
          { name: 'точна права', code: py`m, b = fit_line([1, 2, 3, 4], [3, 5, 7, 9]); assert abs(m - 2) < 1e-12 and abs(b - 1) < 1e-12, f'получих {(m, b)}'` },
          { name: 'шумни данни', code: py`m, b = fit_line([0, 1, 2, 3], [1, 3, 2, 4]); assert abs(m - 0.8) < 1e-12 and abs(b - 1.3) < 1e-12, f'получих {(m, b)}'` },
          { name: 'rmse = 0 при точна права', code: py`assert rmse([1, 2, 3], [2, 4, 6], 2, 0) == 0` },
          { name: 'rmse', code: py`assert abs(rmse([0, 1], [0, 2], 1, 0) - math.sqrt(0.5)) < 1e-12` }
        ]
      }
    },
    {
      id: 'abtest',
      title: 'Битката A срещу B',
      emoji: '⚔️',
      xp: 100,
      source: 'Tuckfield, гл. 3 „Group Comparisons“ (t-Test) и гл. 4 „A/B Testing“; Rayfield, гл. 7',
      theory: `
Пуснал си два варианта на сайта: **A** (стар) и **B** (нов бутон). B изглежда по-добър — но дали не е **случайност**?

**Хипотезен тест:**
- **H₀ (нулева хипотеза):** няма разлика между групите.
- Изчисляваме **t-статистика** — колко стандартни грешки е разликата в средните.
- Ако **p-стойността** < 0.05 → отхвърляме H₀ („статистически значимо“).

**t на Уелч** (не изисква еднакви дисперсии):

\`\`\`
t = (x̄_A - x̄_B) / √( s²_A / n_A + s²_B / n_B )
\`\`\`
(s² е дисперсията на извадката — дели на n − 1)

Tuckfield предупреждава: **закон на Туайман** — ако резултатът изглежда твърде хубав, за да е истина, вероятно има грешка. Пускай и **A/A тест** за проверка на системата!
`,
      example: {
        code: py`import random, statistics as st

rng = random.Random(3)
A = [rng.gauss(10.0, 2) for _ in range(200)]   # минути на сайта, стар дизайн
B = [rng.gauss(10.6, 2) for _ in range(200)]   # нов дизайн

diff = st.mean(B) - st.mean(A)
se = (st.variance(A) / len(A) + st.variance(B) / len(B)) ** 0.5
t = diff / se
print(f'Разлика: {diff:.3f} мин,  t = {t:.2f}')
print('Значимо (|t| > 1.96)!' if abs(t) > 1.96 else 'Може да е случайност.')

# A/A тест: две групи от едно и също разпределение
A2 = [rng.gauss(10.0, 2) for _ in range(200)]
print('A/A t =', round((st.mean(A) - st.mean(A2)) / ((st.variance(A)/200 + st.variance(A2)/200) ** 0.5), 2))`
      },
      quiz: [
        { q: 'Какво твърди нулевата хипотеза в A/B тест?', options: ['B е по-добър', 'Няма разлика между A и B', 'A е по-добър', 'Данните са грешни'], answer: 1, explain: 'H₀ е „скучният“ сценарий, който се опитваме да отхвърлим.' },
        { q: 'При p = 0.01 и праг 0.05…', options: ['Приемаме H₀', 'Отхвърляме H₀', 'Тестът е невалиден', 'Трябват още данни задължително'], answer: 1, explain: 'p < 0.05 → резултатът е статистически значим.' },
        { q: 'За какво служи A/A тестът?', options: ['Да сравни два нови дизайна', 'Да провери, че системата не показва фалшиви разлики', 'Да увеличи продажбите', 'Да пресметне t'], answer: 1, explain: 'Две еднакви групи не бива да показват значима разлика.' }
      ],
      challenge: {
        task: `Напиши \`welch_t(a, b)\`, която връща **t на Уелч** за двете извадки (s² с делител n − 1). Можеш да ползваш \`statistics.mean\` и \`statistics.variance\` или да ги напишеш сам.

\`welch_t([1, 2, 3, 4], [3, 4, 5, 6])\` ≈ \`-2.191\``,
        starter: py`import math

def welch_t(a, b):
    return 0.0

print(welch_t([1, 2, 3, 4], [3, 4, 5, 6]))`,
        solution: py`import math
import statistics as st

def welch_t(a, b):
    se = math.sqrt(st.variance(a) / len(a) + st.variance(b) / len(b))
    return (st.mean(a) - st.mean(b)) / se

print(welch_t([1, 2, 3, 4], [3, 4, 5, 6]))`,
        hints: ['statistics.variance вече дели на n − 1.', 't = (mean(a) - mean(b)) / √(var(a)/n_a + var(b)/n_b)'],
        tests: [
          { name: 'пример', code: py`r = welch_t([1, 2, 3, 4], [3, 4, 5, 6]); assert abs(r - (-2.1908902300206643)) < 1e-9, f'получих {r}'` },
          { name: 'симетрия', code: py`a, b = [5, 7, 9, 4], [1, 2, 2, 8, 3]; assert abs(welch_t(a, b) + welch_t(b, a)) < 1e-12` },
          { name: 'еднакви средни', code: py`assert abs(welch_t([1, 3], [0, 4])) < 1e-12` }
        ]
      }
    },
    {
      id: 'dataviz',
      title: 'БОС: Табло за управление',
      emoji: '🖼️',
      boss: true,
      xp: 150,
      source: 'Rayfield, гл. 3 „Visualization for Business Decision-Making“ (Rolling Averages); Dale, гл. 3 (Matplotlib)',
      theory: `
Една графика казва повече от хиляда реда таблица. Правилата на Dale и Rayfield:

- **Времеви редове** → линейна графика; **категории** → стълбчета; **връзки** → точкова (scatter)
- Винаги: **заглавие, надписи на осите, легенда**
- Шумните данни се изглаждат с **плъзгаща се средна (rolling average)** — средно на последните k стойности. Показва **тренда**, скрит под шума (pandas: \`s.rolling(7).mean()\`).
- **Кумулативна сума** показва натрупания ефект.

**Matplotlib** структура: \`fig, ax = plt.subplots()\` → \`ax.plot(...)\`, \`ax.set_title(...)\`, \`ax.legend()\`. С \`plt.subplots(2, 1)\` правиш табло от няколко графики.
`,
      example: {
        code: py`import math, random
import matplotlib.pyplot as plt

rng = random.Random(5)
days = list(range(1, 91))
sales = [100 + d * 0.8 + 25 * math.sin(d / 7 * 2 * math.pi) + rng.gauss(0, 12) for d in days]

def rolling(v, k):
    return [sum(v[i-k+1:i+1]) / k for i in range(k-1, len(v))]

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(7, 6))
ax1.plot(days, sales, alpha=0.4, label='дневни продажби')
ax1.plot(days[6:], rolling(sales, 7), lw=2, label='7-дневна средна')
ax1.set_title('Продажби'); ax1.legend(); ax1.grid(alpha=.3)

cum = [sum(sales[:i+1]) for i in range(len(sales))]
ax2.fill_between(days, cum, alpha=0.5)
ax2.set_title('Натрупан оборот'); ax2.set_xlabel('ден')
fig.tight_layout()
plt.show()`
      },
      quiz: [
        { q: 'Кой тип графика е най-подходящ за времеви ред?', options: ['Кръгова', 'Линейна', 'Хистограма', 'Топлинна карта'], answer: 1, explain: 'Линията показва промяната във времето.' },
        { q: 'За какво служи плъзгащата се средна?', options: ['Да увеличи шума', 'Да изглади шума и покаже тренда', 'Да сортира данните', 'Да намери максимума'], answer: 1, explain: 'Усредняването на прозорец потиска случайните колебания.' },
        { q: 'Колко стойности връща 7-дневна средна върху 30 дни (без попълване)?', options: ['30', '24', '23', '7'], answer: 1, explain: '30 − 7 + 1 = 24.' }
      ],
      challenge: {
        task: `Напиши \`moving_average(values, k)\`, която връща списък с плъзгащите се средни на прозорци с дължина k (дължина на резултата: \`len(values) - k + 1\`).
- ако \`k > len(values)\` или \`k <= 0\` → върни \`[]\`

После **нарисувай** графика на данните и средната (тя не се тества, но заслужава 🎨).

\`moving_average([1, 2, 3, 4, 5], 3)\` → \`[2.0, 3.0, 4.0]\``,
        starter: py`import matplotlib.pyplot as plt

def moving_average(values, k):
    return []

data = [3, 5, 4, 6, 8, 7, 9, 12, 10, 11]
ma = moving_average(data, 3)
print(ma)
plt.plot(data, label='данни')
plt.plot(range(2, len(data)), ma, label='средна (3)')
plt.legend(); plt.show()`,
        solution: py`import matplotlib.pyplot as plt

def moving_average(values, k):
    if k <= 0 or k > len(values):
        return []
    window = sum(values[:k])
    out = [window / k]
    for i in range(k, len(values)):
        window += values[i] - values[i - k]
        out.append(window / k)
    return out

data = [3, 5, 4, 6, 8, 7, 9, 12, 10, 11]
ma = moving_average(data, 3)
print(ma)
plt.plot(data, label='данни')
plt.plot(range(2, len(data)), ma, label='средна (3)')
plt.legend(); plt.show()`,
        hints: ['Просто решение: [sum(values[i:i+k]) / k for i in range(len(values) - k + 1)]', 'Бонус: плъзгащ се сбор — добавяш новия, вадиш най-стария.'],
        tests: [
          { name: '[1..5], k=3', code: py`r = moving_average([1, 2, 3, 4, 5], 3); assert r == [2.0, 3.0, 4.0], f'получих {r}'` },
          { name: 'k = 1', code: py`assert moving_average([4, 8], 1) == [4.0, 8.0]` },
          { name: 'k твърде голямо', code: py`assert moving_average([1, 2], 5) == []` },
          { name: 'дължина', code: py`assert len(moving_average(list(range(30)), 7)) == 24` }
        ]
      }
    }
  ]
}
