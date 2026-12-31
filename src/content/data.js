// World 4 — Data analysis / Анализ на данни
// Sources: B. Tuckfield "Dive Into Data Science" (2023); K. Dale "Data Visualization with Python and JavaScript" (2nd ed., 2023);
// B. Rayfield "Applied Math with Python" (2026, ch. 2, 3, 7); free: pandas & matplotlib docs, Wikipedia
import { L, py, md } from './i18n.js'

export default {
  id: 'data',
  title: L('Градът на данните', 'Data City'),
  subtitle: L('Статистика, pandas, регресия, A/B тестове, k-means, SQL', 'Statistics, pandas, regression, A/B tests, k-means, SQL'),
  icon: 'insights',
  emoji: '📊',
  color: '#3ddc97',
  unlockStars: 18,
  books: ['B. Tuckfield — Dive Into Data Science (2023)', 'K. Dale — Data Visualization with Python and JavaScript (2023)', 'B. Rayfield — Applied Math with Python (2026)', 'pandas & Matplotlib documentation'],
  levels: [
    // ───────────────────────────────────────────── 1
    {
      id: 'stats',
      title: L('Първият ден като CEO', 'Your first day as CEO'),
      emoji: '📋',
      xp: 70,
      source: L('Tuckfield, гл. 1 „Exploratory Data Analysis“ (Your First Day as CEO, Calculating Summary Statistics, Analyzing Subsets of Data)', 'Tuckfield, ch. 1 “Exploratory Data Analysis” (Your First Day as CEO, Calculating Summary Statistics, Analyzing Subsets of Data)'),
      theory: L(md`
Tuckfield започва книгата си с ролева игра: ти си **новият изпълнителен директор** на компания и трябва бързо да разбереш какво става в нея. Първата стъпка на всеки анализ е **проучвателният анализ на данните (EDA)**: да погледнеш данните, преди да правиш модели.

### Мерки за централна тенденция
- **Средно аритметично** \`x̄ = Σxᵢ / n\` — „центърът на тежестта“. Чувствително е към екстремни стойности (**outliers**): една заплата от 9800 лв. вдига средната на цял отдел.
- **Медиана** — стойността по средата на **сортирания** списък; при четен брой — средното на двете средни. **Устойчива** на outliers, затова „типичната заплата“ се отчита с медиана.
- **Мода** — най-често срещаната стойност (полезна за категории).

### Мерки за разсейване
- **Минимум, максимум, обхват** (max − min) — прости, но чувствителни към единични крайни стойности.
- **Дисперсия** — средният квадрат на отклоненията от средното; **стандартно отклонение** σ — коренът от нея, в същите единици като данните:
~~~
σ = √( Σ(xᵢ − x̄)² / n )            ← за цялата съвкупност (pstdev)
s = √( Σ(xᵢ − x̄)² / (n − 1) )      ← за извадка (stdev)
~~~
Деленето на \`n − 1\` (поправка на Бесел) компенсира това, че изчисляваме отклоненията от **оценено** средно.
- **Квартили и IQR** — Q1 (25%) и Q3 (75%); интерквартилният обхват Q3 − Q1 е основата на „кутията с мустачки“ (boxplot).

При **нормално** (камбановидно) разпределение около 68% от данните са в рамките на ±1σ, а около 95% — в ±2σ.

### Анализ на подмножества
Средното на всичко често скрива историята. Tuckfield разделя данните за наеми на велосипеди на **нощни** и **дневни**, на **сезони** — и картината се променя. Филтрирай, групирай, сравнявай.

### Инструменти
Модулът \`statistics\` има \`mean, median, mode, pstdev, stdev, quantiles\`. В pandas: \`df.describe()\` дава всичко наведнъж. Тук ще ги напишеш сам — така се разбират.

### Научи повече
- [Модулът statistics](https://docs.python.org/3/library/statistics.html)
- [Стандартно отклонение (Wikipedia)](https://en.wikipedia.org/wiki/Standard_deviation)
- [Exploratory data analysis (Wikipedia)](https://en.wikipedia.org/wiki/Exploratory_data_analysis)
`, md`
Tuckfield opens his book with a role-play: you are the **new CEO** of a company and must quickly understand what is going on. The first step of any analysis is **exploratory data analysis (EDA)**: look at the data before you build models.

### Measures of central tendency
- **Mean** \`x̄ = Σxᵢ / n\` — the “centre of gravity”. It is sensitive to extreme values (**outliers**): one salary of 9,800 lifts the average of a whole department.
- **Median** — the middle value of the **sorted** list; for an even count, the mean of the two middle ones. It is **robust** to outliers, which is why “typical salary” is reported as a median.
- **Mode** — the most frequent value (useful for categories).

### Measures of spread
- **Minimum, maximum, range** (max − min) — simple but sensitive to single extreme values.
- **Variance** — the mean squared deviation from the mean; the **standard deviation** σ is its square root, in the same units as the data:
~~~
σ = √( Σ(xᵢ − x̄)² / n )            ← for a whole population (pstdev)
s = √( Σ(xᵢ − x̄)² / (n − 1) )      ← for a sample (stdev)
~~~
Dividing by \`n − 1\` (Bessel’s correction) compensates for measuring deviations from an **estimated** mean.
- **Quartiles and IQR** — Q1 (25%) and Q3 (75%); the interquartile range Q3 − Q1 is the basis of the boxplot.

For a **normal** (bell-shaped) distribution about 68% of the data lie within ±1σ and about 95% within ±2σ.

### Analysing subsets
The overall average often hides the story. Tuckfield splits bike-rental data into **night** and **day**, into **seasons** — and the picture changes. Filter, group, compare.

### Tools
The \`statistics\` module has \`mean, median, mode, pstdev, stdev, quantiles\`. In pandas, \`df.describe()\` gives everything at once. Here you will write them yourself — that’s how you really understand them.

### Learn more
- [The statistics module](https://docs.python.org/3/library/statistics.html)
- [Standard deviation (Wikipedia)](https://en.wikipedia.org/wiki/Standard_deviation)
- [Exploratory data analysis (Wikipedia)](https://en.wikipedia.org/wiki/Exploratory_data_analysis)
`),
      example: {
        code: L(py`import statistics as st

salaries = [2100, 2300, 2250, 2400, 2200, 9800]   # единият е директорът :)
print('Средно :', round(st.mean(salaries), 1))
print('Медиана:', st.median(salaries))
print('σ      :', round(st.pstdev(salaries), 1))
print('Квартили:', st.quantiles(salaries, n=4))

no_boss = salaries[:-1]
print('Без outlier — средно:', st.mean(no_boss), 'медиана:', st.median(no_boss))

# Подмножества: нощни и дневни данни (идея от Tuckfield)
hours = [8, 13, 21, 23, 2, 10, 22, 4]
rides = [120, 180, 60, 30, 10, 150, 45, 8]
night = [r for h, r in zip(hours, rides) if h >= 20 or h < 6]
day = [r for h, r in zip(hours, rides) if 6 <= h < 20]
print('Средно нощем:', st.mean(night), ' денем:', st.mean(day))`, py`import statistics as st

salaries = [2100, 2300, 2250, 2400, 2200, 9800]   # one of them is the boss :)
print('Mean    :', round(st.mean(salaries), 1))
print('Median  :', st.median(salaries))
print('σ       :', round(st.pstdev(salaries), 1))
print('Quartiles:', st.quantiles(salaries, n=4))

no_boss = salaries[:-1]
print('Without the outlier — mean:', st.mean(no_boss), 'median:', st.median(no_boss))

# Subsets: night and day data (an idea from Tuckfield)
hours = [8, 13, 21, 23, 2, 10, 22, 4]
rides = [120, 180, 60, 30, 10, 150, 45, 8]
night = [r for h, r in zip(hours, rides) if h >= 20 or h < 6]
day = [r for h, r in zip(hours, rides) if 6 <= h < 20]
print('Mean at night:', st.mean(night), ' by day:', st.mean(day))`)
      },
      quiz: [
        { q: L('Коя статистика е най-устойчива на една огромна стойност?', 'Which statistic is most robust to one huge value?'), options: [L('Средно', 'Mean'), L('Медиана', 'Median'), L('Максимум', 'Maximum'), L('Обхват', 'Range')], answer: 1, explain: L('Медианата зависи само от средата на сортирания списък.', 'The median only depends on the middle of the sorted list.') },
        { q: L('Каква е медианата на [3, 1, 7, 5]?', 'What is the median of [3, 1, 7, 5]?'), options: ['4', '5', '3', '16'], answer: 0, explain: L('Сортирано: 1, 3, 5, 7 → (3 + 5) / 2 = 4.', 'Sorted: 1, 3, 5, 7 → (3 + 5) / 2 = 4.') },
        { q: L('Какво измерва стандартното отклонение?', 'What does the standard deviation measure?'), options: [L('Средната стойност', 'The average'), L('Разсейването около средното', 'Spread around the mean'), L('Броя стойности', 'The number of values'), L('Корелацията', 'Correlation')], answer: 1, explain: L('Голямо σ = данните са разпръснати.', 'Large σ = the data are spread out.') },
        { q: L('Около какъв дял от нормално разпределените данни са в ±2σ?', 'About what share of normally distributed data lies within ±2σ?'), options: ['50%', '68%', '95%', '100%'], answer: 2, explain: L('Правилото 68–95–99.7.', 'The 68–95–99.7 rule.') }
      ],
      challenge: {
        task: L(md`Напиши \`summary(values)\`, която **без** модула \`statistics\` връща речник:
\`{'mean': ..., 'median': ..., 'min': ..., 'max': ..., 'std': ...}\`

- \`std\` е стандартното отклонение на **популацията** (дели на n).
- медианата при четен брой е средното на двете средни числа.`, md`Write \`summary(values)\` that, **without** the \`statistics\` module, returns a dict:
\`{'mean': ..., 'median': ..., 'min': ..., 'max': ..., 'std': ...}\`

- \`std\` is the **population** standard deviation (divide by n).
- for an even count the median is the mean of the two middle numbers.`),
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
        hints: [L('Медиана: при нечетно n → s[n // 2].', 'Median: for odd n → s[n // 2].'), 'std = math.sqrt(sum((x - mean) ** 2 for x in values) / n)'],
        tests: [
          { name: L('класически пример', 'classic example'), code: L(py`r = summary([2, 4, 4, 4, 5, 5, 7, 9]); assert r['mean'] == 5 and r['median'] == 4.5 and r['std'] == 2, f'получих {r}'`, py`r = summary([2, 4, 4, 4, 5, 5, 7, 9]); assert r['mean'] == 5 and r['median'] == 4.5 and r['std'] == 2, f'got {r}'`) },
          { name: 'min/max', code: py`r = summary([3, -1, 8]); assert r['min'] == -1 and r['max'] == 8 and r['median'] == 3` },
          { name: L('без statistics', 'no statistics module'), code: L(py`assert 'statistics' not in _source, 'реши без модула statistics'`, py`assert 'statistics' not in _source, 'solve it without the statistics module'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 2
    {
      id: 'pandas',
      title: L('Пандите на данните', 'Data pandas'),
      emoji: '🐼',
      xp: 90,
      source: L('Rayfield, гл. 2 „Data Manipulation Basics with Pandas“; Dale, гл. 8 „Introduction to pandas“ и гл. 9 „Cleaning Data with pandas“', 'Rayfield, ch. 2 “Data Manipulation Basics with Pandas”; Dale, ch. 8 “Introduction to pandas” and ch. 9 “Cleaning Data with pandas”'),
      theory: L(md`
**pandas** (Уес Маккини, 2008) е стандартната библиотека за таблични данни в Python — „Excel на стероиди“, но програмируем, повторяем и способен да обработва милиони редове.

### Две основни структури
- **Series** — една колона: стойности + **индекс** (етикети на редовете).
- **DataFrame** — таблица от именувани колони (всяка е Series), споделящи общ индекс.

### Първи поглед (Rayfield: head, info, describe)
~~~
df = pd.read_csv('sales.csv')      # тук: pd.read_csv(io.StringIO(текст))
df.head()        # първите 5 реда
df.info()        # колони, типове, брой непразни стойности
df.describe()    # обобщаващи статистики за числовите колони
df.shape         # (редове, колони)
~~~

### Избор и филтриране
- \`df['цена']\` — една колона; \`df[['град', 'цена']]\` — няколко
- \`df[df['цена'] > 10]\` — **булева маска**: само редовете, където условието е True
- комбиниране: \`(условие1) & (условие2)\`, \`|\` за ИЛИ — **със скоби**! (\`and\`/\`or\` не работят тук)
- \`df.loc[ред, колона]\` по етикет, \`df.iloc[i, j]\` по позиция

### Нови колони — векторизирано
\`df['оборот'] = df['брой'] * df['цена']\` — операцията се прилага върху всички редове наведнъж, без цикъл.

### Групиране и агрегиране
Шаблонът **split → apply → combine**: раздели редовете на групи, приложи функция, събери резултатите.
~~~
df.groupby('град')['оборот'].sum()
df.groupby('град').agg(общо=('оборот', 'sum'), брой=('оборот', 'count'))
~~~
\`.idxmax()\` връща **етикета** на максималната стойност — например кой град печели.

### Чистене на данни (Dale)
Dale напомня, че подготовката на данните отнема по-голямата част от времето на анализатора. Типични проблеми:
- **липсващи стойности** (\`NaN\`): \`df.isna().sum()\` ги брои; \`df.dropna()\` маха редовете; \`df.fillna({'брой': 0})\` ги попълва
- **дубликати**: \`df.drop_duplicates()\`
- **смесени типове** (числа като текст): \`pd.to_numeric(...)\`
- **дати**: \`pd.to_datetime(...)\`

Решението как да попълниш липсваща стойност е **аналитично**, не техническо: 0, средното или изтриване могат да дадат различни изводи.

⏳ Първото пускане зарежда pandas — няколко секунди.

### Научи повече
- [10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)
- [Group by: split-apply-combine](https://pandas.pydata.org/docs/user_guide/groupby.html)
- [Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
`, md`
**pandas** (Wes McKinney, 2008) is Python’s standard library for tabular data — “Excel on steroids”, but programmable, repeatable and able to handle millions of rows.

### Two core structures
- **Series** — one column: values + an **index** (row labels).
- **DataFrame** — a table of named columns (each a Series) sharing one index.

### A first look (Rayfield: head, info, describe)
~~~
df = pd.read_csv('sales.csv')      # here: pd.read_csv(io.StringIO(text))
df.head()        # the first 5 rows
df.info()        # columns, dtypes, non-null counts
df.describe()    # summary statistics for numeric columns
df.shape         # (rows, columns)
~~~

### Selecting and filtering
- \`df['price']\` — one column; \`df[['city', 'price']]\` — several
- \`df[df['price'] > 10]\` — a **boolean mask**: only rows where the condition is True
- combining: \`(cond1) & (cond2)\`, \`|\` for OR — **with parentheses**! (\`and\`/\`or\` don’t work here)
- \`df.loc[row, col]\` by label, \`df.iloc[i, j]\` by position

### New columns — vectorised
\`df['revenue'] = df['units'] * df['price']\` — applied to every row at once, no loop.

### Grouping and aggregation
The **split → apply → combine** pattern: split rows into groups, apply a function, combine the results.
~~~
df.groupby('city')['revenue'].sum()
df.groupby('city').agg(total=('revenue', 'sum'), n=('revenue', 'count'))
~~~
\`.idxmax()\` returns the **label** of the maximum value — e.g. which city wins.

### Cleaning data (Dale)
Dale reminds us that preparing data takes most of an analyst’s time. Typical problems:
- **missing values** (\`NaN\`): \`df.isna().sum()\` counts them; \`df.dropna()\` drops rows; \`df.fillna({'units': 0})\` fills them
- **duplicates**: \`df.drop_duplicates()\`
- **mixed types** (numbers stored as text): \`pd.to_numeric(...)\`
- **dates**: \`pd.to_datetime(...)\`

How to fill a missing value is an **analytical** decision, not a technical one: 0, the mean, or dropping the row can lead to different conclusions.

⏳ The first run loads pandas — a few seconds.

### Learn more
- [10 minutes to pandas](https://pandas.pydata.org/docs/user_guide/10min.html)
- [Group by: split-apply-combine](https://pandas.pydata.org/docs/user_guide/groupby.html)
- [Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
`),
      example: {
        code: L(py`import io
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
print(df[(df['продукт'] == 'кафе') & (df['брой'] > 90)])
print('\nОбобщение:')
print(df.describe().round(2))`, py`import io
import pandas as pd

csv = """city,product,units,price
London,coffee,120,2.5
Leeds,coffee,80,2.2
London,tea,40,1.8
York,coffee,95,2.4
Leeds,tea,,1.7
York,tea,30,1.9"""

df = pd.read_csv(io.StringIO(csv))
print(df)
print('\nMissing:', df['units'].isna().sum())
df = df.fillna({'units': 0})
df['revenue'] = df['units'] * df['price']
print(df.groupby('city')['revenue'].sum().sort_values(ascending=False))
print('\nOnly coffee above 90 units:')
print(df[(df['product'] == 'coffee') & (df['units'] > 90)])
print('\nSummary:')
print(df.describe().round(2))`)
      },
      quiz: [
        { q: L('Какво връща df.groupby("град")["оборот"].sum()?', 'What does df.groupby("city")["revenue"].sum() return?'), options: [L('Число', 'A number'), L('Сума на оборота за всеки град', 'Total revenue per city'), L('Броя редове', 'The number of rows'), L('Грешка', 'An error')], answer: 1, explain: L('Групира по град и сумира колоната.', 'It groups by city and sums the column.') },
        { q: L('Как филтрираш редовете с цена > 10?', 'How do you filter rows with price > 10?'), options: ['df.filter(10)', L("df[df['цена'] > 10]", "df[df['price'] > 10]"), "df.where('price>10')", "df['price' > 10]"], answer: 1, explain: L('Булева маска в квадратни скоби.', 'A boolean mask in square brackets.') },
        { q: L('Какво прави fillna(0)?', 'What does fillna(0) do?'), options: [L('Трие празните редове', 'Deletes empty rows'), L('Заменя липсващите стойности с 0', 'Replaces missing values with 0'), L('Сортира', 'Sorts'), L('Нищо', 'Nothing')], answer: 1, explain: 'NaN → 0.' },
        { q: L('Как се комбинират две условия във филтър на pandas?', 'How do you combine two conditions in a pandas filter?'), options: ['cond1 and cond2', '(cond1) & (cond2)', 'cond1 && cond2', 'cond1 + cond2'], answer: 1, explain: L('& и | със скоби; and/or не работят с колони.', '& and | with parentheses; and/or do not work on columns.') }
      ],
      challenge: {
        task: L(md`Дадени са продажби в CSV. Напиши \`top_city(csv_text)\`, която:
1. чете данните с pandas
2. попълва липсващия \`брой\` с 0
3. смята \`оборот = брой * цена\`
4. връща **името на града** с най-голям общ оборот (низ).`, md`You are given sales as CSV. Write \`top_city(csv_text)\` that:
1. reads the data with pandas
2. fills missing \`units\` with 0
3. computes \`revenue = units * price\`
4. returns the **name of the city** with the largest total revenue (a string).`),
        starter: L(py`import io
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
print(top_city(data))`, py`import io
import pandas as pd

def top_city(csv_text):
    df = pd.read_csv(io.StringIO(csv_text))
    return ''

data = """city,units,price
London,10,2
York,30,1
London,5,2
Leeds,,5
York,1,1"""
print(top_city(data))`),
        solution: L(py`import io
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
print(top_city(data))`, py`import io
import pandas as pd

def top_city(csv_text):
    df = pd.read_csv(io.StringIO(csv_text))
    df = df.fillna({'units': 0})
    df['revenue'] = df['units'] * df['price']
    return str(df.groupby('city')['revenue'].sum().idxmax())

data = """city,units,price
London,10,2
York,30,1
London,5,2
Leeds,,5
York,1,1"""
print(top_city(data))`),
        hints: [L("df.groupby('град')['оборот'].sum() дава сумите.", "df.groupby('city')['revenue'].sum() gives the totals."), L('.idxmax() връща етикета (града) с максимална стойност.', '.idxmax() returns the label (city) with the largest value.')],
        tests: [
          { name: L('Варна печели', 'York wins'), code: L(py`r = top_city(data); assert r == 'Варна', f'получих {r!r}'`, py`r = top_city(data); assert r == 'York', f'got {r!r}'`) },
          { name: L('друг набор', 'another dataset'), code: L(py`assert top_city("град,брой,цена\nА,1,100\nБ,50,1\nА,,3") == 'А'`, py`assert top_city("city,units,price\nA,1,100\nB,50,1\nA,,3") == 'A'`) },
          { name: L('връща низ', 'returns a string'), code: py`assert isinstance(top_city(data), str)` }
        ]
      }
    },
    // ───────────────────────────────────────────── 3
    {
      id: 'correlation',
      title: L('Тайните връзки', 'Hidden connections'),
      emoji: '🔗',
      xp: 90,
      source: L('Tuckfield, гл. 1 (Exploring Correlations, Understanding Strong vs. Weak Correlations, Creating Heat Maps)', 'Tuckfield, ch. 1 (Exploring Correlations, Understanding Strong vs. Weak Correlations, Creating Heat Maps)'),
      theory: L(md`
### Ковариация и корелация
Когато едната величина расте, расте ли и другата? **Ковариацията** \`Σ(xᵢ − x̄)(yᵢ − ȳ)\` е положителна, ако отклоненията обикновено имат еднакъв знак. Но стойността ѝ зависи от единиците (сантиметри или метри?). Затова я **нормираме** — така се получава **коефициентът на Пирсън**:
~~~
r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √( Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)² )
~~~
r е винаги между **−1 и +1** и няма единици.

### Тълкуване
| r | Връзка |
|---|---|
| ≈ +1 | силна положителна (точките са почти на възходяща права) |
| ≈ +0.5 | умерена положителна |
| ≈ 0 | няма **линейна** връзка |
| ≈ −1 | силна отрицателна |

Праговете „силна/слаба“ са условни и зависят от областта — Tuckfield показва графики на силни и слаби корелации, за да се изгради интуиция.

### Капани
- **r ≈ 0 не значи „няма връзка“** — само „няма права линия“. Точки по парабола \`y = x²\` симетрично около 0 дават r ≈ 0, въпреки перфектната зависимост. **Винаги рисувай** данните.
- **Outliers** могат да създадат или да скрият корелация.
- **Корелация ≠ причинност.** Продажбите на сладолед корелират с удавянията — но причината е лятото (**скрита променлива**). Причинност се доказва с **експеримент** (A/B тест — две нива по-нататък).

### Топлинна карта
С много променливи \`df.corr()\` (или \`np.corrcoef\`) дава **корелационна матрица** — симетрична, с единици по диагонала. **Топлинната карта** (heat map) я оцветява: червено/синьо за силни положителни/отрицателни връзки — така се забелязват с един поглед.

### Научи повече
- [Pearson correlation coefficient (Wikipedia)](https://en.wikipedia.org/wiki/Pearson_correlation_coefficient)
- [Spurious Correlations — забавни фалшиви корелации](https://www.tylervigen.com/spurious-correlations)
- [Correlation does not imply causation (Wikipedia)](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation)
`, md`
### Covariance and correlation
When one quantity goes up, does the other? **Covariance** \`Σ(xᵢ − x̄)(yᵢ − ȳ)\` is positive if deviations usually share a sign. But its value depends on the units (centimetres or metres?). So we **normalise** it — which gives **Pearson’s coefficient**:
~~~
r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √( Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)² )
~~~
r always lies between **−1 and +1** and has no units.

### Interpretation
| r | Relationship |
|---|---|
| ≈ +1 | strong positive (points almost on a rising line) |
| ≈ +0.5 | moderate positive |
| ≈ 0 | no **linear** relationship |
| ≈ −1 | strong negative |

The “strong/weak” thresholds are conventions that depend on the field — Tuckfield shows plots of strong and weak correlations to build intuition.

### Traps
- **r ≈ 0 does not mean “no relationship”** — only “no straight line”. Points on a parabola \`y = x²\` placed symmetrically around 0 give r ≈ 0 despite a perfect dependence. **Always plot** your data.
- **Outliers** can create or hide a correlation.
- **Correlation ≠ causation.** Ice-cream sales correlate with drownings — but the cause is summer (a **hidden variable**). Causation is established by **experiment** (an A/B test — two levels ahead).

### Heat maps
With many variables, \`df.corr()\` (or \`np.corrcoef\`) produces a **correlation matrix** — symmetric, with ones on the diagonal. A **heat map** colours it: red/blue for strong positive/negative links — so you can spot them at a glance.

### Learn more
- [Pearson correlation coefficient (Wikipedia)](https://en.wikipedia.org/wiki/Pearson_correlation_coefficient)
- [Spurious Correlations — fun fake correlations](https://www.tylervigen.com/spurious-correlations)
- [Correlation does not imply causation (Wikipedia)](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation)
`),
      example: {
        code: L(py`import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
temp = rng.uniform(10, 35, 60)
icecream = 20 * temp + rng.normal(0, 60, 60)
umbrellas = 300 - 6 * temp + rng.normal(0, 30, 60)
noise = rng.normal(0, 1, 60)

M = np.corrcoef([temp, icecream, umbrellas, noise])
labels = ['темп.', 'сладолед', 'чадъри', 'шум']
print(np.round(M, 2))

x = np.linspace(-1, 1, 41)
print('r за y = x² (перфектна, но нелинейна връзка):', round(np.corrcoef(x, x**2)[0, 1], 3))

plt.imshow(M, cmap='coolwarm', vmin=-1, vmax=1)
plt.xticks(range(4), labels); plt.yticks(range(4), labels)
for i in range(4):
    for j in range(4):
        plt.text(j, i, f'{M[i, j]:.2f}', ha='center', va='center')
plt.colorbar(); plt.title('Корелационна топлинна карта')
plt.show()`, py`import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
temp = rng.uniform(10, 35, 60)
icecream = 20 * temp + rng.normal(0, 60, 60)
umbrellas = 300 - 6 * temp + rng.normal(0, 30, 60)
noise = rng.normal(0, 1, 60)

M = np.corrcoef([temp, icecream, umbrellas, noise])
labels = ['temp', 'ice cream', 'umbrellas', 'noise']
print(np.round(M, 2))

x = np.linspace(-1, 1, 41)
print('r for y = x² (perfect but non-linear link):', round(np.corrcoef(x, x**2)[0, 1], 3))

plt.imshow(M, cmap='coolwarm', vmin=-1, vmax=1)
plt.xticks(range(4), labels); plt.yticks(range(4), labels)
for i in range(4):
    for j in range(4):
        plt.text(j, i, f'{M[i, j]:.2f}', ha='center', va='center')
plt.colorbar(); plt.title('Correlation heat map')
plt.show()`)
      },
      quiz: [
        { q: L('r = -0.95 означава…', 'r = -0.95 means…'), options: [L('Няма връзка', 'No relationship'), L('Силна отрицателна линейна връзка', 'A strong negative linear relationship'), L('Слаба положителна', 'A weak positive one'), L('Грешка в данните', 'A data error')], answer: 1, explain: L('Близо до -1: когато едното расте, другото намалява.', 'Close to -1: as one grows, the other shrinks.') },
        { q: L('Силна корелация доказва ли причинност?', 'Does a strong correlation prove causation?'), options: [L('Да, винаги', 'Yes, always'), L('Не', 'No'), L('Само при r = 1', 'Only when r = 1'), L('Само с pandas', 'Only with pandas')], answer: 1, explain: L('Може да има трета, скрита причина.', 'There may be a third, hidden cause.') },
        { q: L('В какви граници е r на Пирсън?', 'What range does Pearson’s r take?'), options: [L('0 до 1', '0 to 1'), L('-1 до 1', '-1 to 1'), L('0 до 100', '0 to 100'), L('без граници', 'unbounded')], answer: 1, explain: L('От -1 до +1.', 'From -1 to +1.') },
        { q: L('Точки по y = x² за x от -1 до 1 дават r ≈ ?', 'Points on y = x² for x from -1 to 1 give r ≈ ?'), options: ['1', '0', '-1', '0.5'], answer: 1, explain: L('Връзката е перфектна, но не линейна — r я „не вижда“.', 'The relationship is perfect but not linear — r does not “see” it.') }
      ],
      challenge: {
        task: L(md`Напиши \`pearson(x, y)\` **без** NumPy — по формулата от теорията.

\`pearson([1, 2, 3], [2, 4, 6])\` → \`1.0\`
\`pearson([1, 2, 3], [3, 2, 1])\` → \`-1.0\``, md`Write \`pearson(x, y)\` **without** NumPy — using the formula from the theory.

\`pearson([1, 2, 3], [2, 4, 6])\` → \`1.0\`
\`pearson([1, 2, 3], [3, 2, 1])\` → \`-1.0\``),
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
        hints: [L('Числител: сбор от (a - mx) * (b - my) за двойките от zip(x, y).', 'Numerator: the sum of (a - mx) * (b - my) over the pairs from zip(x, y).'), L('Знаменател: √(Σ(a-mx)²) · √(Σ(b-my)²).', 'Denominator: √(Σ(a-mx)²) · √(Σ(b-my)²).')],
        tests: [
          { name: L('перфектно +', 'perfect +'), code: py`assert abs(pearson([1, 2, 3], [2, 4, 6]) - 1) < 1e-12` },
          { name: L('перфектно −', 'perfect −'), code: py`assert abs(pearson([1, 2, 3], [3, 2, 1]) + 1) < 1e-12` },
          { name: L('реални данни', 'real data'), code: L(py`r = pearson([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]); assert abs(r - 0.8) < 1e-12, f'получих {r}'`, py`r = pearson([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]); assert abs(r - 0.8) < 1e-12, f'got {r}'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 4
    {
      id: 'regression',
      title: L('Оракулът на регресията', 'The regression oracle'),
      emoji: '🔮',
      xp: 100,
      source: L('Tuckfield, гл. 2 „Forecasting“ (Performing Linear Regression, Calculating Error Measurements, Trying More Regression Models)', 'Tuckfield, ch. 2 “Forecasting” (Performing Linear Regression, Calculating Error Measurements, Trying More Regression Models)'),
      theory: L(md`
Корелацията казва „има връзка“. **Регресията** казва „ето каква е“ — и позволява да **прогнозираш**. Tuckfield я използва, за да предвиди търсенето от клиенти за следващите месеци.

### Права линия през облак от точки
Търсим права \`ŷ = m·x + b\`. За всяка точка **остатъкът** (грешката) е \`yᵢ − ŷᵢ\`. Методът на **най-малките квадрати** (Лежандър 1805, Гаус) избира m и b така, че **сборът от квадратите на остатъците** да е минимален. Решението е в затворен вид:
~~~
m = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²
b = ȳ − m·x̄
~~~
Правата винаги минава през точката (x̄, ȳ). Наклонът m е „с колко се променя y, когато x нарасне с 1“. Връзка с корелацията: \`m = r · (sy / sx)\`.

### Мерки за грешка
- **MAE** (средна абсолютна грешка) — средното на \`|yᵢ − ŷᵢ|\`; лесна за тълкуване.
- **RMSE** (корен от средноквадратичната грешка) — \`√(Σ(yᵢ − ŷᵢ)² / n)\`; наказва **големите** грешки повече. В същите единици като y.
- **R²** (коефициент на детерминация) — какъв дял от вариацията на y обяснява моделът; при проста линейна регресия R² = r².

### Повече модели (Tuckfield)
- **Полиномна** регресия: \`np.polyfit(x, y, 2)\` прекарва парабола; по-висока степен пасва по-добре на **старите** данни, но може да **преобучи** (overfitting) — да научи шума и да прогнозира зле.
- **Многомерна** регресия: няколко входа (\`цена\`, \`реклама\`, \`сезон\`).
- **Тригонометрични** членове (sin, cos) улавят **сезонност**.

Правилният избор се прави, като тестваш модела на данни, които **не е виждал** (например последните месеци).

### Екстраполация — внимание!
Прогноза далеч извън обхвата на данните е рискована: трендът може да се промени. Колкото по-далеч прогнозираш, толкова по-несигурно е.

### Научи повече
- [Simple linear regression (Wikipedia)](https://en.wikipedia.org/wiki/Simple_linear_regression)
- [numpy.polyfit](https://numpy.org/doc/stable/reference/generated/numpy.polyfit.html)
- [Overfitting (Wikipedia)](https://en.wikipedia.org/wiki/Overfitting)
`, md`
Correlation says “there is a link”. **Regression** says “here is what it looks like” — and lets you **forecast**. Tuckfield uses it to predict customer demand for the coming months.

### A straight line through a cloud of points
We look for a line \`ŷ = m·x + b\`. For each point the **residual** (error) is \`yᵢ − ŷᵢ\`. The **least squares** method (Legendre 1805, Gauss) chooses m and b so that the **sum of squared residuals** is as small as possible. The solution has a closed form:
~~~
m = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²
b = ȳ − m·x̄
~~~
The line always passes through (x̄, ȳ). The slope m is “how much y changes when x grows by 1”. Link to correlation: \`m = r · (sy / sx)\`.

### Error measures
- **MAE** (mean absolute error) — the average of \`|yᵢ − ŷᵢ|\`; easy to interpret.
- **RMSE** (root mean squared error) — \`√(Σ(yᵢ − ŷᵢ)² / n)\`; punishes **big** errors more. In the same units as y.
- **R²** (coefficient of determination) — the share of y’s variation the model explains; for simple linear regression R² = r².

### More models (Tuckfield)
- **Polynomial** regression: \`np.polyfit(x, y, 2)\` fits a parabola; higher degrees fit the **old** data better but can **overfit** — learn the noise and forecast badly.
- **Multivariate** regression: several inputs (\`price\`, \`advertising\`, \`season\`).
- **Trigonometric** terms (sin, cos) capture **seasonality**.

You choose well by testing the model on data it **has not seen** (for example the most recent months).

### Extrapolation — careful!
Forecasting far outside the range of your data is risky: the trend may change. The further ahead you predict, the less certain it is.

### Learn more
- [Simple linear regression (Wikipedia)](https://en.wikipedia.org/wiki/Simple_linear_regression)
- [numpy.polyfit](https://numpy.org/doc/stable/reference/generated/numpy.polyfit.html)
- [Overfitting (Wikipedia)](https://en.wikipedia.org/wiki/Overfitting)
`),
      example: {
        code: L(py`import numpy as np
import matplotlib.pyplot as plt

months = np.arange(1, 13)
demand = np.array([30, 34, 33, 40, 44, 43, 50, 55, 53, 60, 63, 66])

m, b = np.polyfit(months, demand, 1)
pred = m * months + b
rmse = np.sqrt(np.mean((demand - pred) ** 2))
mae = np.mean(np.abs(demand - pred))
r2 = np.corrcoef(months, demand)[0, 1] ** 2
print(f'y = {m:.2f}·x + {b:.2f},  MAE = {mae:.2f}, RMSE = {rmse:.2f}, R² = {r2:.3f}')
print('Прогноза за месец 15:', round(m * 15 + b, 1))

future = np.arange(1, 16)
plt.scatter(months, demand, label='данни')
plt.plot(future, m * future + b, 'r--', label='регресия')
plt.legend(); plt.xlabel('месец'); plt.ylabel('търсене')
plt.title('Прогноза на търсенето')
plt.show()`, py`import numpy as np
import matplotlib.pyplot as plt

months = np.arange(1, 13)
demand = np.array([30, 34, 33, 40, 44, 43, 50, 55, 53, 60, 63, 66])

m, b = np.polyfit(months, demand, 1)
pred = m * months + b
rmse = np.sqrt(np.mean((demand - pred) ** 2))
mae = np.mean(np.abs(demand - pred))
r2 = np.corrcoef(months, demand)[0, 1] ** 2
print(f'y = {m:.2f}·x + {b:.2f},  MAE = {mae:.2f}, RMSE = {rmse:.2f}, R² = {r2:.3f}')
print('Forecast for month 15:', round(m * 15 + b, 1))

future = np.arange(1, 16)
plt.scatter(months, demand, label='data')
plt.plot(future, m * future + b, 'r--', label='regression')
plt.legend(); plt.xlabel('month'); plt.ylabel('demand')
plt.title('Demand forecast')
plt.show()`)
      },
      quiz: [
        { q: L('Какво минимизира методът на най-малките квадрати?', 'What does least squares minimise?'), options: [L('Сбора от грешките', 'The sum of the errors'), L('Сбора от квадратите на грешките', 'The sum of squared errors'), L('Максималната грешка', 'The largest error'), L('Наклона', 'The slope')], answer: 1, explain: L('Оттам и името.', 'Hence the name.') },
        { q: L('Какво връща np.polyfit(x, y, 1)?', 'What does np.polyfit(x, y, 1) return?'), options: ['[b, m]', '[m, b]', 'r', 'RMSE'], answer: 1, explain: L('Коефициенти от най-високата степен надолу: наклон, после пресечна точка.', 'Coefficients from the highest power down: slope, then intercept.') },
        { q: L('Коя мярка наказва повече големите грешки?', 'Which measure punishes big errors more?'), options: ['MAE', 'RMSE', L('Медиана', 'Median'), L('Обхват', 'Range')], answer: 1, explain: L('Квадратът усилва големите отклонения.', 'Squaring amplifies large deviations.') },
        { q: L('Какво е overfitting (преобучение)?', 'What is overfitting?'), options: [L('Моделът е твърде прост', 'The model is too simple'), L('Моделът научава шума и прогнозира зле нови данни', 'The model learns the noise and predicts new data badly'), L('Твърде много данни', 'Too much data'), L('Грешка в pandas', 'A pandas error')], answer: 1, explain: L('Затова тестваме с данни, които моделът не е виждал.', 'That’s why we test on data the model has not seen.') }
      ],
      challenge: {
        task: L(md`Напиши:
1. \`fit_line(x, y)\` → кортеж \`(m, b)\` по формулите на най-малките квадрати (без NumPy).
2. \`rmse(x, y, m, b)\` → средноквадратичната грешка на правата.

\`fit_line([1, 2, 3, 4], [3, 5, 7, 9])\` → \`(2.0, 1.0)\``, md`Write:
1. \`fit_line(x, y)\` → a tuple \`(m, b)\` using the least-squares formulas (no NumPy).
2. \`rmse(x, y, m, b)\` → the root mean squared error of the line.

\`fit_line([1, 2, 3, 4], [3, 5, 7, 9])\` → \`(2.0, 1.0)\``),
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
          { name: L('точна права', 'exact line'), code: L(py`m, b = fit_line([1, 2, 3, 4], [3, 5, 7, 9]); assert abs(m - 2) < 1e-12 and abs(b - 1) < 1e-12, f'получих {(m, b)}'`, py`m, b = fit_line([1, 2, 3, 4], [3, 5, 7, 9]); assert abs(m - 2) < 1e-12 and abs(b - 1) < 1e-12, f'got {(m, b)}'`) },
          { name: L('шумни данни', 'noisy data'), code: L(py`m, b = fit_line([0, 1, 2, 3], [1, 3, 2, 4]); assert abs(m - 0.8) < 1e-12 and abs(b - 1.3) < 1e-12, f'получих {(m, b)}'`, py`m, b = fit_line([0, 1, 2, 3], [1, 3, 2, 4]); assert abs(m - 0.8) < 1e-12 and abs(b - 1.3) < 1e-12, f'got {(m, b)}'`) },
          { name: L('rmse = 0 при точна права', 'rmse = 0 for an exact line'), code: py`assert rmse([1, 2, 3], [2, 4, 6], 2, 0) == 0` },
          { name: 'rmse', code: py`assert abs(rmse([0, 1], [0, 2], 1, 0) - math.sqrt(0.5)) < 1e-12` }
        ]
      }
    },
    // ───────────────────────────────────────────── 5
    {
      id: 'abtest',
      title: L('Битката A срещу B', 'The battle of A versus B'),
      emoji: '⚔️',
      xp: 100,
      source: L('Tuckfield, гл. 3 „Group Comparisons“ (The t-Test) и гл. 4 „A/B Testing“ (Twyman’s Law and A/A Testing); Rayfield, гл. 7 (Hypothesis Testing, The A/B Test)', 'Tuckfield, ch. 3 “Group Comparisons” (The t-Test) and ch. 4 “A/B Testing” (Twyman’s Law and A/A Testing); Rayfield, ch. 7 (Hypothesis Testing, The A/B Test)'),
      theory: L(md`
Пуснал си два варианта на сайта: **A** (стар) и **B** (нов бутон). B изглежда по-добър — но дали не е просто **случайност**? Всяка извадка има шум; две групи почти никога нямат точно еднакво средно, дори да няма реална разлика.

### A/B тест = рандомизиран експеримент
Потребителите се разпределят **на случаен принцип** в A или B. Случайността гарантира, че групите са еднакви във всичко останало — затова разликата може да се припише на промяната. Това е начинът да се докаже **причинност**, а не просто корелация.

### Проверка на хипотези
1. **Нулева хипотеза H₀**: няма разлика (средните са равни).
2. **Алтернативна хипотеза H₁**: има разлика.
3. Пресмятаме **тестова статистика** — колко „стандартни грешки“ е наблюдаваната разлика.
4. **p-стойност**: вероятността да видим поне толкова голяма разлика, **ако H₀ е вярна**.
5. Ако p < α (обикновено **0.05**), **отхвърляме H₀** — резултатът е „статистически значим“.

p-стойността **не е** вероятността H₀ да е вярна и не казва колко е голям ефектът.

### t-тест на Уелч
Сравнява средните на две групи, без да изисква еднакви дисперсии:
~~~
t = (x̄_A − x̄_B) / √( s²_A / n_A + s²_B / n_B )
~~~
(s² е дисперсията на извадката — с делител n − 1.) Знаменателят е **стандартната грешка** на разликата: тя намалява с растежа на извадките, затова големи извадки улавят малки ефекти. При големи групи |t| > 1.96 съответства приблизително на p < 0.05. В SciPy: \`scipy.stats.ttest_ind(a, b, equal_var=False)\`.

### Значимо ≠ важно
С милиони потребители и нищожна разлика от 0.01% може да е „значима“. Гледай **размера на ефекта** (effect size) и дали има бизнес смисъл. Решавай **предварително** колко голяма извадка ти трябва (статистическа мощност).

### Законът на Туайман и A/A тестове
Tuckfield цитира **закона на Туайман**: всяка цифра, която изглежда интересна или различна, обикновено е грешна. Ако B е +40% — първо търси бъг. **A/A тестът** (две групи с **еднаква** версия) проверява самата система: ако тя „намира“ значима разлика твърде често (над ~5% от случаите), нещо не е наред.

### Капани
- **Надзъртане** (peeking): да спреш теста, щом p падне под 0.05 — значително увеличава фалшивите открития.
- **Много сравнения**: тествай 20 метрики и една ще е „значима“ случайно.

### Научи повече
- [Welch’s t-test (Wikipedia)](https://en.wikipedia.org/wiki/Welch%27s_t-test)
- [scipy.stats.ttest_ind](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html)
- [ASA Statement on p-values (2016)](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf)
`, md`
You have launched two versions of a website: **A** (old) and **B** (new button). B looks better — but could it be mere **chance**? Every sample is noisy; two groups almost never have exactly the same mean, even when there is no real difference.

### An A/B test = a randomised experiment
Users are assigned **at random** to A or B. Randomisation makes the groups alike in everything else — so the difference can be attributed to the change. That is how you establish **causation**, not just correlation.

### Hypothesis testing
1. **Null hypothesis H₀**: there is no difference (the means are equal).
2. **Alternative hypothesis H₁**: there is a difference.
3. Compute a **test statistic** — how many “standard errors” the observed difference is.
4. **p-value**: the probability of seeing a difference at least this large **if H₀ were true**.
5. If p < α (usually **0.05**) we **reject H₀** — the result is “statistically significant”.

A p-value is **not** the probability that H₀ is true, and it does not tell you how large the effect is.

### Welch’s t-test
Compares two group means without assuming equal variances:
~~~
t = (x̄_A − x̄_B) / √( s²_A / n_A + s²_B / n_B )
~~~
(s² is the sample variance — divisor n − 1.) The denominator is the **standard error** of the difference: it shrinks as samples grow, which is why large samples detect small effects. For large groups |t| > 1.96 corresponds roughly to p < 0.05. In SciPy: \`scipy.stats.ttest_ind(a, b, equal_var=False)\`.

### Significant ≠ important
With millions of users a tiny 0.01% difference can be “significant”. Look at the **effect size** and whether it matters for the business. Decide **in advance** how big a sample you need (statistical power).

### Twyman’s law and A/A tests
Tuckfield cites **Twyman’s law**: any figure that looks interesting or different is usually wrong. If B shows +40%, look for a bug first. An **A/A test** (two groups with the **same** version) checks the system itself: if it “finds” a significant difference too often (more than ~5% of the time), something is broken.

### Traps
- **Peeking**: stopping the test as soon as p drops below 0.05 — greatly inflates false discoveries.
- **Multiple comparisons**: test 20 metrics and one will be “significant” by chance.

### Learn more
- [Welch’s t-test (Wikipedia)](https://en.wikipedia.org/wiki/Welch%27s_t-test)
- [scipy.stats.ttest_ind](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html)
- [ASA Statement on p-values (2016)](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf)
`),
      example: {
        code: L(py`import random, statistics as st

rng = random.Random(3)
A = [rng.gauss(10.0, 2) for _ in range(200)]   # минути на сайта, стар дизайн
B = [rng.gauss(10.6, 2) for _ in range(200)]   # нов дизайн

def welch(a, b):
    se = (st.variance(a) / len(a) + st.variance(b) / len(b)) ** 0.5
    return (st.mean(a) - st.mean(b)) / se

t = welch(B, A)
print(f'Разлика: {st.mean(B) - st.mean(A):.3f} мин,  t = {t:.2f}')
print('Значимо (|t| > 1.96)!' if abs(t) > 1.96 else 'Може да е случайност.')

# 1000 A/A теста: колко пъти „откриваме“ разлика, която я няма?
false_alarms = 0
for _ in range(1000):
    x = [rng.gauss(10, 2) for _ in range(50)]
    y = [rng.gauss(10, 2) for _ in range(50)]
    if abs(welch(x, y)) > 1.96:
        false_alarms += 1
print(f'Фалшиви тревоги при A/A: {false_alarms / 10:.1f}% (очаквано ≈ 5%)')`, py`import random, statistics as st

rng = random.Random(3)
A = [rng.gauss(10.0, 2) for _ in range(200)]   # minutes on site, old design
B = [rng.gauss(10.6, 2) for _ in range(200)]   # new design

def welch(a, b):
    se = (st.variance(a) / len(a) + st.variance(b) / len(b)) ** 0.5
    return (st.mean(a) - st.mean(b)) / se

t = welch(B, A)
print(f'Difference: {st.mean(B) - st.mean(A):.3f} min,  t = {t:.2f}')
print('Significant (|t| > 1.96)!' if abs(t) > 1.96 else 'Could be chance.')

# 1,000 A/A tests: how often do we "find" a difference that isn't there?
false_alarms = 0
for _ in range(1000):
    x = [rng.gauss(10, 2) for _ in range(50)]
    y = [rng.gauss(10, 2) for _ in range(50)]
    if abs(welch(x, y)) > 1.96:
        false_alarms += 1
print(f'False alarms in A/A: {false_alarms / 10:.1f}% (expected ≈ 5%)')`)
      },
      quiz: [
        { q: L('Какво твърди нулевата хипотеза в A/B тест?', 'What does the null hypothesis claim in an A/B test?'), options: [L('B е по-добър', 'B is better'), L('Няма разлика между A и B', 'There is no difference between A and B'), L('A е по-добър', 'A is better'), L('Данните са грешни', 'The data are wrong')], answer: 1, explain: L('H₀ е „скучният“ сценарий, който се опитваме да отхвърлим.', 'H₀ is the “boring” scenario we try to reject.') },
        { q: L('При p = 0.01 и праг 0.05…', 'With p = 0.01 and a 0.05 threshold…'), options: [L('Приемаме H₀', 'We accept H₀'), L('Отхвърляме H₀', 'We reject H₀'), L('Тестът е невалиден', 'The test is invalid'), L('Трябват още данни задължително', 'We must collect more data')], answer: 1, explain: L('p < 0.05 → резултатът е статистически значим.', 'p < 0.05 → the result is statistically significant.') },
        { q: L('За какво служи A/A тестът?', 'What is an A/A test for?'), options: [L('Да сравни два нови дизайна', 'Comparing two new designs'), L('Да провери, че системата не показва фалшиви разлики', 'Checking the system does not show fake differences'), L('Да увеличи продажбите', 'Increasing sales'), L('Да пресметне t', 'Computing t')], answer: 1, explain: L('Две еднакви групи не бива да показват значима разлика (освен в ~5% от случаите).', 'Two identical groups should not show a significant difference (except ~5% of the time).') },
        { q: L('Какво НЕ е p-стойността?', 'What is a p-value NOT?'), options: [L('Вероятност за поне толкова голяма разлика при вярна H₀', 'The probability of a difference this large if H₀ is true'), L('Вероятността H₀ да е вярна', 'The probability that H₀ is true'), L('Число между 0 и 1', 'A number between 0 and 1'), L('Основа за решение при праг α', 'A basis for a decision at threshold α')], answer: 1, explain: L('Честа грешка — p се смята ПРИ допускане, че H₀ е вярна.', 'A common mistake — p is computed ASSUMING H₀ is true.') }
      ],
      challenge: {
        task: L(md`Напиши \`welch_t(a, b)\`, която връща **t на Уелч** за двете извадки (s² с делител n − 1). Можеш да ползваш \`statistics.mean\` и \`statistics.variance\` или да ги напишеш сам.

\`welch_t([1, 2, 3, 4], [3, 4, 5, 6])\` ≈ \`-2.191\``, md`Write \`welch_t(a, b)\` that returns **Welch’s t** for the two samples (s² with divisor n − 1). You may use \`statistics.mean\` and \`statistics.variance\` or write them yourself.

\`welch_t([1, 2, 3, 4], [3, 4, 5, 6])\` ≈ \`-2.191\``),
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
        hints: [L('statistics.variance вече дели на n − 1.', 'statistics.variance already divides by n − 1.'), 't = (mean(a) - mean(b)) / √(var(a)/n_a + var(b)/n_b)'],
        tests: [
          { name: L('пример', 'example'), code: L(py`r = welch_t([1, 2, 3, 4], [3, 4, 5, 6]); assert abs(r - (-2.1908902300206643)) < 1e-9, f'получих {r}'`, py`r = welch_t([1, 2, 3, 4], [3, 4, 5, 6]); assert abs(r - (-2.1908902300206643)) < 1e-9, f'got {r}'`) },
          { name: L('симетрия', 'symmetry'), code: py`a, b = [5, 7, 9, 4], [1, 2, 2, 8, 3]; assert abs(welch_t(a, b) + welch_t(b, a)) < 1e-12` },
          { name: L('еднакви средни', 'equal means'), code: py`assert abs(welch_t([1, 3], [0, 4])) < 1e-12` }
        ]
      }
    },
    // ───────────────────────────────────────────── 6 BOSS
    {
      id: 'dataviz',
      title: L('БОС: Табло за управление', 'BOSS: The dashboard'),
      emoji: '🖼️',
      boss: true,
      xp: 150,
      source: L('Rayfield, гл. 3 „Visualization for Business Decision-Making“ (Smoothing Trends with Rolling Averages, Visualizing Cumulative Effects); Dale, гл. 7 (Calculating a Moving Average) и гл. 10 „Visualizing Data with Matplotlib“', 'Rayfield, ch. 3 “Visualization for Business Decision-Making” (Smoothing Trends with Rolling Averages, Visualizing Cumulative Effects); Dale, ch. 7 (Calculating a Moving Average) and ch. 10 “Visualizing Data with Matplotlib”'),
      theory: L(md`
Една добра графика казва повече от хиляда реда таблица — и е начинът да **убедиш** хората, които вземат решения.

### Избор на графика според данните (Rayfield)
| Данни | Графика |
|---|---|
| **времеви ред** (продажби по дни) | линейна |
| **категории** (продажби по град) | стълбчета (bar) |
| **връзка** между две величини | точкова (scatter) |
| **разпределение** | хистограма, boxplot |
| **части от цялото** | стълбчета с натрупване; кръгова — пестеливо |

### Анатомия на Matplotlib (Dale, гл. 10)
- **Figure** — целият „лист“; **Axes** — една графика с осите си. Обектно-ориентираният стил е най-ясен:
~~~
fig, ax = plt.subplots()
ax.plot(x, y, label='продажби')
ax.set_title('…'); ax.set_xlabel('…'); ax.set_ylabel('…')
ax.legend(); ax.grid(alpha=0.3)
~~~
- \`plt.subplots(2, 1)\` дава **табло** от няколко графики една под друга.
- Винаги: **заглавие, надписи на осите (с единици), легенда**. Стълбчетата започват от **нула** — иначе разликите изглеждат преувеличени.

### Плъзгаща се средна (rolling average)
Дневните данни са **шумни** (делнични дни, празници, случайност). **Плъзгащата се средна** с прозорец k заменя всяка точка със средното на последните k стойности — шумът се изглажда и **трендът** излиза наяве. 7-дневната средна премахва седмичния цикъл. Резултатът има \`n − k + 1\` стойности. Dale я пресмята с NumPy, а в pandas е \`s.rolling(7).mean()\`.

**Бърз трик**: вместо всеки път да сумираш k числа, пази **плъзгащ се сбор** — добави новата стойност и извади най-старата. Така алгоритъмът е O(n) вместо O(n·k).

### Кумулативна сума
\`np.cumsum\` / \`s.cumsum()\` показва **натрупания ефект** — общ оборот от началото на годината, напредък към цел.

### Принципи
Едно послание на графика; махни ненужната „украса“; използвай цвета за смисъл (подчертай важното, останалото — сиво); съобразявай се с далтонизма (избягвай само червено/зелено).

### Научи повече
- [Matplotlib — Quick start guide](https://matplotlib.org/stable/users/explain/quick_start.html)
- [pandas — Windowing operations (rolling)](https://pandas.pydata.org/docs/user_guide/window.html)
- [From Data to Viz — коя графика кога](https://www.data-to-viz.com/)
`, md`
A good chart says more than a thousand rows of a table — and it is how you **convince** the people who make decisions.

### Choosing a chart for the data (Rayfield)
| Data | Chart |
|---|---|
| **time series** (sales per day) | line |
| **categories** (sales per city) | bar |
| **relationship** between two quantities | scatter |
| **distribution** | histogram, boxplot |
| **parts of a whole** | stacked bars; pie — sparingly |

### Anatomy of Matplotlib (Dale, ch. 10)
- **Figure** — the whole “sheet”; **Axes** — one plot with its axes. The object-oriented style is clearest:
~~~
fig, ax = plt.subplots()
ax.plot(x, y, label='sales')
ax.set_title('…'); ax.set_xlabel('…'); ax.set_ylabel('…')
ax.legend(); ax.grid(alpha=0.3)
~~~
- \`plt.subplots(2, 1)\` gives a **dashboard** of plots stacked vertically.
- Always: a **title, axis labels (with units), a legend**. Bars start at **zero** — otherwise differences look exaggerated.

### Rolling (moving) average
Daily data are **noisy** (weekdays, holidays, chance). A **rolling average** with window k replaces each point with the mean of the last k values — the noise is smoothed out and the **trend** emerges. A 7-day average removes the weekly cycle. The result has \`n − k + 1\` values. Dale computes it with NumPy; in pandas it is \`s.rolling(7).mean()\`.

**Quick trick**: instead of summing k numbers every time, keep a **running sum** — add the newest value and subtract the oldest. That makes the algorithm O(n) instead of O(n·k).

### Cumulative sum
\`np.cumsum\` / \`s.cumsum()\` shows the **accumulated effect** — year-to-date revenue, progress towards a goal.

### Principles
One message per chart; remove needless “decoration”; use colour for meaning (highlight what matters, grey for the rest); mind colour blindness (avoid relying on red/green alone).

### Learn more
- [Matplotlib — Quick start guide](https://matplotlib.org/stable/users/explain/quick_start.html)
- [pandas — Windowing operations (rolling)](https://pandas.pydata.org/docs/user_guide/window.html)
- [From Data to Viz — which chart when](https://www.data-to-viz.com/)
`),
      example: {
        code: L(py`import math, random
import matplotlib.pyplot as plt

rng = random.Random(5)
days = list(range(1, 91))
sales = [100 + d * 0.8 + 25 * math.sin(d / 7 * 2 * math.pi) + rng.gauss(0, 12) for d in days]

def rolling(v, k):
    return [sum(v[i-k+1:i+1]) / k for i in range(k-1, len(v))]

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(7, 6))
ax1.plot(days, sales, alpha=0.4, label='дневни продажби')
ax1.plot(days[6:], rolling(sales, 7), lw=2, label='7-дневна средна')
ax1.set_title('Продажби'); ax1.set_ylabel('бр.'); ax1.legend(); ax1.grid(alpha=.3)

cum = [sum(sales[:i+1]) for i in range(len(sales))]
ax2.fill_between(days, cum, alpha=0.5)
ax2.set_title('Натрупан оборот'); ax2.set_xlabel('ден')
fig.tight_layout()
plt.show()`, py`import math, random
import matplotlib.pyplot as plt

rng = random.Random(5)
days = list(range(1, 91))
sales = [100 + d * 0.8 + 25 * math.sin(d / 7 * 2 * math.pi) + rng.gauss(0, 12) for d in days]

def rolling(v, k):
    return [sum(v[i-k+1:i+1]) / k for i in range(k-1, len(v))]

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(7, 6))
ax1.plot(days, sales, alpha=0.4, label='daily sales')
ax1.plot(days[6:], rolling(sales, 7), lw=2, label='7-day average')
ax1.set_title('Sales'); ax1.set_ylabel('units'); ax1.legend(); ax1.grid(alpha=.3)

cum = [sum(sales[:i+1]) for i in range(len(sales))]
ax2.fill_between(days, cum, alpha=0.5)
ax2.set_title('Cumulative revenue'); ax2.set_xlabel('day')
fig.tight_layout()
plt.show()`)
      },
      quiz: [
        { q: L('Кой тип графика е най-подходящ за времеви ред?', 'Which chart suits a time series best?'), options: [L('Кръгова', 'Pie'), L('Линейна', 'Line'), L('Хистограма', 'Histogram'), L('Топлинна карта', 'Heat map')], answer: 1, explain: L('Линията показва промяната във времето.', 'A line shows change over time.') },
        { q: L('За какво служи плъзгащата се средна?', 'What is a rolling average for?'), options: [L('Да увеличи шума', 'To add noise'), L('Да изглади шума и покаже тренда', 'To smooth noise and reveal the trend'), L('Да сортира данните', 'To sort the data'), L('Да намери максимума', 'To find the maximum')], answer: 1, explain: L('Усредняването на прозорец потиска случайните колебания.', 'Averaging over a window damps random fluctuations.') },
        { q: L('Колко стойности връща 7-дневна средна върху 30 дни (без попълване)?', 'How many values does a 7-day average over 30 days return (no padding)?'), options: ['30', '24', '23', '7'], answer: 1, explain: '30 − 7 + 1 = 24.' },
        { q: L('Защо стълбчетата трябва да започват от нула?', 'Why should bar charts start at zero?'), options: [L('Изискване на Matplotlib', 'Matplotlib requires it'), L('Иначе разликите изглеждат преувеличени', 'Otherwise differences look exaggerated'), L('За по-хубав цвят', 'For nicer colours'), L('Не трябва', 'They should not')], answer: 1, explain: L('Дължината на стълбчето кодира стойността — отрязаната ос я изкривява.', 'Bar length encodes value — a truncated axis distorts it.') }
      ],
      challenge: {
        task: L(md`Напиши \`moving_average(values, k)\`, която връща списък с плъзгащите се средни на прозорци с дължина k (дължина на резултата: \`len(values) - k + 1\`).
- ако \`k > len(values)\` или \`k <= 0\` → върни \`[]\`

После **нарисувай** графика на данните и средната (тя не се тества, но заслужава 🎨).

\`moving_average([1, 2, 3, 4, 5], 3)\` → \`[2.0, 3.0, 4.0]\``, md`Write \`moving_average(values, k)\` that returns a list of rolling means over windows of length k (result length: \`len(values) - k + 1\`).
- if \`k > len(values)\` or \`k <= 0\` → return \`[]\`

Then **plot** the data and the average (not tested, but it deserves 🎨).

\`moving_average([1, 2, 3, 4, 5], 3)\` → \`[2.0, 3.0, 4.0]\``),
        starter: L(py`import matplotlib.pyplot as plt

def moving_average(values, k):
    return []

data = [3, 5, 4, 6, 8, 7, 9, 12, 10, 11]
ma = moving_average(data, 3)
print(ma)
plt.plot(data, label='данни')
plt.plot(range(2, len(data)), ma, label='средна (3)')
plt.legend(); plt.show()`, py`import matplotlib.pyplot as plt

def moving_average(values, k):
    return []

data = [3, 5, 4, 6, 8, 7, 9, 12, 10, 11]
ma = moving_average(data, 3)
print(ma)
plt.plot(data, label='data')
plt.plot(range(2, len(data)), ma, label='average (3)')
plt.legend(); plt.show()`),
        solution: L(py`import matplotlib.pyplot as plt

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
plt.legend(); plt.show()`, py`import matplotlib.pyplot as plt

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
plt.plot(data, label='data')
plt.plot(range(2, len(data)), ma, label='average (3)')
plt.legend(); plt.show()`),
        hints: [L('Просто решение: [sum(values[i:i+k]) / k for i in range(len(values) - k + 1)]', 'Simple solution: [sum(values[i:i+k]) / k for i in range(len(values) - k + 1)]'), L('Бонус: плъзгащ се сбор — добавяш новия, вадиш най-стария.', 'Bonus: a running sum — add the newest, subtract the oldest.')],
        tests: [
          { name: '[1..5], k=3', code: L(py`r = moving_average([1, 2, 3, 4, 5], 3); assert r == [2.0, 3.0, 4.0], f'получих {r}'`, py`r = moving_average([1, 2, 3, 4, 5], 3); assert r == [2.0, 3.0, 4.0], f'got {r}'`) },
          { name: 'k = 1', code: py`assert moving_average([4, 8], 1) == [4.0, 8.0]` },
          { name: L('k твърде голямо', 'k too large'), code: py`assert moving_average([1, 2], 5) == []` },
          { name: L('дължина', 'length'), code: py`assert len(moving_average(list(range(30)), 7)) == 24` }
        ]
      }
    }
  ]
}
