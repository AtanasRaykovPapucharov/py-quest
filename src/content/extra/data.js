// Extra data lessons: k-means clustering, SQL with sqlite3
// Sources: Tuckfield ch. 7 "Unsupervised Learning" (k-means, elbow), ch. 11 "Data Science in Other Languages" (SQL);
// docs.python.org sqlite3, scikit-learn docs
import { L, py, md } from '../i18n.js'

export default [
  {
    after: 'abtest',
    id: 'kmeans',
    title: L('Групи без етикети (k-means)', 'Groups without labels (k-means)'),
    emoji: '🫧',
    xp: 100,
    source: L('Tuckfield, гл. 7 „Unsupervised Learning“ (Clustering, k-means, Elbow method)', 'Tuckfield, ch. 7 “Unsupervised Learning” (Clustering, k-means, Elbow method)'),
    theory: L(md`
Досега винаги имахме **отговор** за ученето: цена, клас, „кликнал/не кликнал“. Това е **обучение с учител** (supervised). Често обаче имаш само данни без етикети — клиенти, песни, точки на карта — и искаш да откриеш **естествени групи**. Това е **обучение без учител** (unsupervised), а търсенето на групи — **клъстеризация** (Tuckfield, гл. 7).

### Алгоритъмът k-means
Избираш k — броя групи. После:
1. **Начало**: избери k точки за начални **центроиди** (центрове).
2. **Присвояване**: всяка точка отива при **най-близкия** центроид (евклидово разстояние).
3. **Обновяване**: всеки центроид се мести в **средното** на точките си.
4. Повтаряй 2–3, докато присвояванията спрат да се променят.

Алгоритъмът винаги спира, защото всяка стъпка намалява (или запазва) **сумата от квадратите на разстоянията** до центроидите — наричана *инерция* или WCSS.

### Колко групи? Методът на лакътя
k трябва да избереш ти. Пусни k-means за k = 1, 2, 3… и начертай инерцията. Тя винаги намалява, но в един момент спадът рязко се забавя — „лакът“ на графиката. Там обикновено е разумният брой групи (Tuckfield).

### Капани
- **Мащабиране**: ако едната колона е в левове (хиляди), а другата — възраст (десетки), разстоянието се определя почти само от парите. Стандартизирай колоните (z-оценки) преди клъстеризация.
- **Началото има значение**: различни начални центроиди могат да дадат различни (по-лоши) решения. Затова scikit-learn пуска алгоритъма няколко пъти (\`n_init\`) и ползва умно начало **k-means++**.
- k-means търси **кръгли групи с подобен размер**; за удължени или вложени форми има други методи (DBSCAN, йерархична клъстеризация).
- Групите **нямат имена** — ти трябва да ги разгледаш и да решиш какво означават („пестеливи редовни клиенти“, „еднократни големи покупки“…).

### В Python
~~~
from sklearn.cluster import KMeans
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
km.labels_, km.cluster_centers_, km.inertia_
~~~

### Научи повече
- [scikit-learn — Clustering: K-means](https://scikit-learn.org/stable/modules/clustering.html#k-means)
- [Visualizing K-Means (интерактивно)](https://www.naftaliharris.com/blog/visualizing-k-means-clustering/)
- [k-means clustering (Wikipedia)](https://en.wikipedia.org/wiki/K-means_clustering)
`, md`
So far we always had an **answer** to learn from: a price, a class, “clicked/didn’t click”. That is **supervised** learning. Often, though, you only have unlabelled data — customers, songs, points on a map — and want to discover **natural groups**. That is **unsupervised** learning, and finding groups is **clustering** (Tuckfield, ch. 7).

### The k-means algorithm
You choose k — the number of groups. Then:
1. **Start**: pick k points as initial **centroids** (centres).
2. **Assign**: every point goes to the **nearest** centroid (Euclidean distance).
3. **Update**: each centroid moves to the **mean** of its points.
4. Repeat 2–3 until the assignments stop changing.

The algorithm always stops, because each step lowers (or keeps) the **sum of squared distances** to the centroids — called *inertia* or WCSS.

### How many groups? The elbow method
You have to pick k. Run k-means for k = 1, 2, 3… and plot the inertia. It always decreases, but at some point the drop slows sharply — an “elbow” in the chart. That is usually a sensible number of groups (Tuckfield).

### Pitfalls
- **Scaling**: if one column is in dollars (thousands) and another is age (tens), the distance is decided almost entirely by money. Standardise the columns (z-scores) before clustering.
- **The start matters**: different initial centroids can give different (worse) solutions. That is why scikit-learn runs the algorithm several times (\`n_init\`) and uses the smart **k-means++** start.
- k-means looks for **round groups of similar size**; for elongated or nested shapes there are other methods (DBSCAN, hierarchical clustering).
- The groups **have no names** — you have to inspect them and decide what they mean (“thrifty regulars”, “one-off big spenders”…).

### In Python
~~~
from sklearn.cluster import KMeans
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
km.labels_, km.cluster_centers_, km.inertia_
~~~

### Learn more
- [scikit-learn — Clustering: K-means](https://scikit-learn.org/stable/modules/clustering.html#k-means)
- [Visualizing K-Means (interactive)](https://www.naftaliharris.com/blog/visualizing-k-means-clustering/)
- [k-means clustering (Wikipedia)](https://en.wikipedia.org/wiki/K-means_clustering)
`),
    example: {
      code: L(py`import random
import matplotlib.pyplot as plt

rng = random.Random(3)
centers = [(2, 2), (7, 3), (4, 8)]
pts = [(cx + rng.gauss(0, 0.9), cy + rng.gauss(0, 0.9)) for cx, cy in centers for _ in range(60)]

def kmeans(pts, k, iters=20, seed=0):
    cent = random.Random(seed).sample(pts, k)
    for _ in range(iters):
        groups = [[] for _ in range(k)]
        for p in pts:
            i = min(range(k), key=lambda j: (p[0] - cent[j][0]) ** 2 + (p[1] - cent[j][1]) ** 2)
            groups[i].append(p)
        cent = [(sum(x for x, _ in g) / len(g), sum(y for _, y in g) / len(g)) if g else cent[i]
                for i, g in enumerate(groups)]
    inertia = sum(min((p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 for c in cent) for p in pts)
    return cent, groups, inertia

fig, (a1, a2) = plt.subplots(1, 2, figsize=(9, 4))
cent, groups, _ = kmeans(pts, 3)
for g in groups:
    a1.scatter([x for x, _ in g], [y for _, y in g], s=12)
a1.scatter([c[0] for c in cent], [c[1] for c in cent], c='k', marker='X', s=120)
a1.set_title('k = 3: намерени групи')
ks = range(1, 8)
a2.plot(ks, [kmeans(pts, k)[2] for k in ks], 'o-'); a2.set_title('Метод на лакътя'); a2.set_xlabel('k')
fig.tight_layout(); plt.show()`, py`import random
import matplotlib.pyplot as plt

rng = random.Random(3)
centers = [(2, 2), (7, 3), (4, 8)]
pts = [(cx + rng.gauss(0, 0.9), cy + rng.gauss(0, 0.9)) for cx, cy in centers for _ in range(60)]

def kmeans(pts, k, iters=20, seed=0):
    cent = random.Random(seed).sample(pts, k)
    for _ in range(iters):
        groups = [[] for _ in range(k)]
        for p in pts:
            i = min(range(k), key=lambda j: (p[0] - cent[j][0]) ** 2 + (p[1] - cent[j][1]) ** 2)
            groups[i].append(p)
        cent = [(sum(x for x, _ in g) / len(g), sum(y for _, y in g) / len(g)) if g else cent[i]
                for i, g in enumerate(groups)]
    inertia = sum(min((p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 for c in cent) for p in pts)
    return cent, groups, inertia

fig, (a1, a2) = plt.subplots(1, 2, figsize=(9, 4))
cent, groups, _ = kmeans(pts, 3)
for g in groups:
    a1.scatter([x for x, _ in g], [y for _, y in g], s=12)
a1.scatter([c[0] for c in cent], [c[1] for c in cent], c='k', marker='X', s=120)
a1.set_title('k = 3: groups found')
ks = range(1, 8)
a2.plot(ks, [kmeans(pts, k)[2] for k in ks], 'o-'); a2.set_title('Elbow method'); a2.set_xlabel('k')
fig.tight_layout(); plt.show()`)
    },
    quiz: [
      { q: L('Какво прави стъпката „обновяване“ в k-means?', 'What does the “update” step of k-means do?'), options: [L('Мести центроида в средното на точките му', 'Moves each centroid to the mean of its points'), L('Добавя нова група', 'Adds a new group'), L('Изтрива точки', 'Deletes points'), L('Сменя k', 'Changes k')], answer: 0, explain: L('После точките се преразпределят отново.', 'Then the points are reassigned.') },
      { q: L('k-means е пример за…', 'k-means is an example of…'), options: [L('обучение с учител', 'supervised learning'), L('обучение без учител', 'unsupervised learning'), L('обучение с подсилване', 'reinforcement learning'), L('регресия', 'regression')], answer: 1, explain: L('Данните нямат етикети.', 'The data has no labels.') },
      { q: L('Защо се мащабират колоните преди k-means?', 'Why scale columns before k-means?'), options: [L('За да е по-бързо', 'To be faster'), L('За да не доминира колоната с най-големи числа в разстоянието', 'So the column with the largest numbers doesn’t dominate the distance'), L('Задължително е в Python', 'Python requires it'), L('За по-хубави графики', 'For nicer charts')], answer: 1, explain: L('Евклидовото разстояние чувства единиците.', 'Euclidean distance is unit-sensitive.') },
      { q: L('Как помага „методът на лакътя“?', 'What does the “elbow method” help with?'), options: [L('Избор на k', 'Choosing k'), L('Избор на начални точки', 'Choosing starting points'), L('Мащабиране', 'Scaling'), L('Чистене на данни', 'Cleaning data')], answer: 0, explain: L('Търсиш k, след което инерцията спада бавно.', 'Look for the k after which inertia drops slowly.') }
    ],
    challenge: {
      task: L(md`Напиши k-means за **едномерни** данни (детерминиран — без случайност):

\`kmeans_1d(values, centroids, iters=100)\` — започва от дадените \`centroids\`, повтаря „присвояване към най-близкия → средно“ и спира, когато центроидите не се променят (или след \`iters\` стъпки). Връща **списък с центроидите** (в реда, в който са дадени). Група без точки запазва стария си центроид.

\`kmeans_1d([1, 2, 3, 10, 11, 12], [0, 5])\` → \`[2.0, 11.0]\``, md`Write k-means for **one-dimensional** data (deterministic — no randomness):

\`kmeans_1d(values, centroids, iters=100)\` — starts from the given \`centroids\`, repeats “assign to the nearest → mean” and stops when the centroids no longer change (or after \`iters\` steps). Return the **list of centroids** (in the order given). A group with no points keeps its old centroid.

\`kmeans_1d([1, 2, 3, 10, 11, 12], [0, 5])\` → \`[2.0, 11.0]\``),
      starter: py`def kmeans_1d(values, centroids, iters=100):
    cent = list(centroids)
    return cent

print(kmeans_1d([1, 2, 3, 10, 11, 12], [0, 5]))`,
      solution: py`def kmeans_1d(values, centroids, iters=100):
    cent = [float(c) for c in centroids]
    for _ in range(iters):
        groups = [[] for _ in cent]
        for v in values:
            i = min(range(len(cent)), key=lambda j: abs(v - cent[j]))
            groups[i].append(v)
        new = [sum(g) / len(g) if g else cent[i] for i, g in enumerate(groups)]
        if new == cent:
            break
        cent = new
    return cent

print(kmeans_1d([1, 2, 3, 10, 11, 12], [0, 5]))`,
      hints: [L('За всяка стойност: i = min(range(k), key=lambda j: abs(v - cent[j])).', 'For each value: i = min(range(k), key=lambda j: abs(v - cent[j])).'), L('Новите центроиди: sum(g)/len(g), или старият, ако g е празен.', 'New centroids: sum(g)/len(g), or the old one if g is empty.')],
      tests: [
        { name: L('две групи', 'two groups'), code: py`assert kmeans_1d([1, 2, 3, 10, 11, 12], [0, 5]) == [2.0, 11.0]` },
        { name: L('три групи', 'three groups'), code: py`r = kmeans_1d([1, 1.5, 5, 5.5, 9, 9.5], [0, 4, 8]); assert [round(c, 6) for c in r] == [1.25, 5.25, 9.25], r` },
        { name: L('празна група', 'empty group'), code: py`assert kmeans_1d([1, 2, 3], [2, 100]) == [2.0, 100.0]` },
        { name: L('нужни са няколко итерации', 'needs several iterations'), code: py`r = kmeans_1d([0, 1, 2, 8, 9, 10, 20, 21, 22], [0, 1, 2]); assert [round(c, 6) for c in r] == [1.0, 9.0, 21.0], r` }
      ]
    }
  },
  {
    after: 'kmeans',
    id: 'sql',
    title: L('Разговор с базата данни (SQL)', 'Talking to the database (SQL)'),
    emoji: '🗄️',
    xp: 100,
    source: L('Tuckfield, гл. 11 „Data Science in Other Languages“ (Winning Soccer Games with SQL: Reading and Analyzing Data, Running SQL Queries, Combining Data by Joining Tables); документация на sqlite3', 'Tuckfield, ch. 11 “Data Science in Other Languages” (Winning Soccer Games with SQL: Reading and Analyzing Data, Running SQL Queries, Combining Data by Joining Tables); sqlite3 documentation'),
    theory: L(md`
Повечето данни по света не живеят в CSV файлове, а в **релационни бази данни** — таблици с редове и колони, свързани чрез ключове. Езикът, на който ги питаш, е **SQL** (Structured Query Language). Tuckfield го нарича задължителен за всеки data scientist. Python идва с вградена база **SQLite** — модулът \`sqlite3\`, без сървър и инсталация.

### Основната заявка
~~~
SELECT name, goals            -- кои колони
FROM players                  -- от коя таблица
WHERE team = 'Levski'         -- кои редове (филтър)
ORDER BY goals DESC           -- подредба
LIMIT 3                       -- колко реда
~~~
SQL е **декларативен**: казваш *какво* искаш, а базата решава *как* да го намери.

### Агрегиране и групиране
~~~
SELECT team, COUNT(*) AS n, AVG(goals) AS avg_goals
FROM players
GROUP BY team
HAVING COUNT(*) >= 2
~~~
\`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` смятат по групи. \`WHERE\` филтрира **редове** преди групиране, \`HAVING\` — **групи** след него. Това е точно \`groupby\` от pandas.

### Свързване на таблици (JOIN)
Данните се пазят **без повторения**: отборите в една таблица, играчите — в друга, с колона \`team_id\`. \`JOIN\` ги сглобява:
~~~
SELECT p.name, t.city
FROM players p JOIN teams t ON p.team_id = t.id
~~~
\`INNER JOIN\` пази само съвпаденията; \`LEFT JOIN\` пази всички редове отляво, дори без съвпадение (с \`NULL\`).

### sqlite3 в Python
~~~
import sqlite3
con = sqlite3.connect(':memory:')      # или 'file.db'
con.execute('CREATE TABLE t (name TEXT, score INTEGER)')
con.executemany('INSERT INTO t VALUES (?, ?)', rows)
con.execute('SELECT * FROM t WHERE score > ?', (50,)).fetchall()
~~~

### ⚠️ SQL инжекция
**Никога** не сглобявай заявка с f-string от потребителски вход: \`f"... WHERE name = '{name}'"\` — вход като \`x' OR '1'='1\` връща цялата таблица (или изтрива нещо). Винаги ползвай **параметри** \`?\` — базата ги третира като данни, не като код.

pandas също говори SQL: \`pd.read_sql_query(sql, con)\` връща DataFrame.

### Научи повече
- [sqlite3 — DB-API 2.0 interface](https://docs.python.org/3/library/sqlite3.html)
- [SQLBolt — интерактивни уроци по SQL](https://sqlbolt.com/)
- [SQL injection (OWASP)](https://owasp.org/www-community/attacks/SQL_Injection)
`, md`
Most of the world’s data doesn’t live in CSV files but in **relational databases** — tables of rows and columns linked by keys. The language you ask them in is **SQL** (Structured Query Language). Tuckfield calls it essential for every data scientist. Python ships with a built-in **SQLite** database — the \`sqlite3\` module, no server or installation required.

### The basic query
~~~
SELECT name, goals            -- which columns
FROM players                  -- from which table
WHERE team = 'Arsenal'        -- which rows (filter)
ORDER BY goals DESC           -- ordering
LIMIT 3                       -- how many rows
~~~
SQL is **declarative**: you say *what* you want, and the database decides *how* to find it.

### Aggregation and grouping
~~~
SELECT team, COUNT(*) AS n, AVG(goals) AS avg_goals
FROM players
GROUP BY team
HAVING COUNT(*) >= 2
~~~
\`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\` compute per group. \`WHERE\` filters **rows** before grouping, \`HAVING\` filters **groups** after it. This is exactly pandas’ \`groupby\`.

### Joining tables (JOIN)
Data is stored **without repetition**: teams in one table, players in another, with a \`team_id\` column. \`JOIN\` puts them together:
~~~
SELECT p.name, t.city
FROM players p JOIN teams t ON p.team_id = t.id
~~~
\`INNER JOIN\` keeps only matches; \`LEFT JOIN\` keeps every row on the left, even without a match (with \`NULL\`).

### sqlite3 in Python
~~~
import sqlite3
con = sqlite3.connect(':memory:')      # or 'file.db'
con.execute('CREATE TABLE t (name TEXT, score INTEGER)')
con.executemany('INSERT INTO t VALUES (?, ?)', rows)
con.execute('SELECT * FROM t WHERE score > ?', (50,)).fetchall()
~~~

### ⚠️ SQL injection
**Never** build a query with an f-string from user input: \`f"... WHERE name = '{name}'"\` — an input like \`x' OR '1'='1\` returns the whole table (or deletes something). Always use **parameters** \`?\` — the database treats them as data, not code.

pandas speaks SQL too: \`pd.read_sql_query(sql, con)\` returns a DataFrame.

### Learn more
- [sqlite3 — DB-API 2.0 interface](https://docs.python.org/3/library/sqlite3.html)
- [SQLBolt — interactive SQL lessons](https://sqlbolt.com/)
- [SQL injection (OWASP)](https://owasp.org/www-community/attacks/SQL_Injection)
`),
    example: {
      code: L(py`import sqlite3

con = sqlite3.connect(':memory:')
con.executescript('''
CREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE players (name TEXT, team_id INTEGER, goals INTEGER);
''')
con.executemany('INSERT INTO teams VALUES (?, ?, ?)',
                [(1, 'Сини', 'София'), (2, 'Зелени', 'Разград'), (3, 'Червени', 'Пловдив')])
con.executemany('INSERT INTO players VALUES (?, ?, ?)',
                [('Иво', 1, 12), ('Мая', 1, 7), ('Петър', 2, 15), ('Дани', 2, 3), ('Ели', 3, 9)])

print('Топ 3 голмайстори:')
for row in con.execute('SELECT name, goals FROM players ORDER BY goals DESC LIMIT 3'):
    print('  ', row)

print('Голове по град:')
q = '''SELECT t.city, COUNT(*) AS играчи, SUM(p.goals) AS голове
       FROM players p JOIN teams t ON p.team_id = t.id
       GROUP BY t.city ORDER BY голове DESC'''
for row in con.execute(q):
    print('  ', row)

# параметри срещу SQL инжекция
evil = "x' OR '1'='1"
print('безопасно:', con.execute('SELECT * FROM players WHERE name = ?', (evil,)).fetchall())`, py`import sqlite3

con = sqlite3.connect(':memory:')
con.executescript('''
CREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE players (name TEXT, team_id INTEGER, goals INTEGER);
''')
con.executemany('INSERT INTO teams VALUES (?, ?, ?)',
                [(1, 'Blues', 'London'), (2, 'Reds', 'Liverpool'), (3, 'Whites', 'Leeds')])
con.executemany('INSERT INTO players VALUES (?, ?, ?)',
                [('Ivy', 1, 12), ('May', 1, 7), ('Pete', 2, 15), ('Dan', 2, 3), ('Eli', 3, 9)])

print('Top 3 scorers:')
for row in con.execute('SELECT name, goals FROM players ORDER BY goals DESC LIMIT 3'):
    print('  ', row)

print('Goals by city:')
q = '''SELECT t.city, COUNT(*) AS players, SUM(p.goals) AS goals
       FROM players p JOIN teams t ON p.team_id = t.id
       GROUP BY t.city ORDER BY goals DESC'''
for row in con.execute(q):
    print('  ', row)

# parameters against SQL injection
evil = "x' OR '1'='1"
print('safe:', con.execute('SELECT * FROM players WHERE name = ?', (evil,)).fetchall())`)
    },
    quiz: [
      { q: L('Каква е разликата между WHERE и HAVING?', 'What is the difference between WHERE and HAVING?'), options: [L('Няма разлика', 'None'), L('WHERE филтрира редове преди групиране, HAVING — групи след него', 'WHERE filters rows before grouping, HAVING filters groups after it'), L('HAVING е по-бърз', 'HAVING is faster'), L('WHERE е само за числа', 'WHERE is only for numbers')], answer: 1, explain: L('HAVING може да ползва агрегати като COUNT(*).', 'HAVING can use aggregates such as COUNT(*).') },
      { q: L('Кой JOIN пази всички редове от лявата таблица?', 'Which JOIN keeps every row of the left table?'), options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', L('никой', 'none')], answer: 1, explain: L('Липсващите стойности стават NULL.', 'Missing values become NULL.') },
      { q: L('Как се предпазваш от SQL инжекция?', 'How do you guard against SQL injection?'), options: [L('С f-string', 'With an f-string'), L('С параметри ?', 'With ? parameters'), L('С главни букви', 'With capital letters'), L('С LIMIT', 'With LIMIT')], answer: 1, explain: L('Параметрите се третират като данни, никога като код.', 'Parameters are treated as data, never as code.') },
      { q: L('На какво в pandas отговаря GROUP BY?', 'What does GROUP BY correspond to in pandas?'), options: ['merge', 'groupby', 'sort_values', 'dropna'], answer: 1, explain: L('А JOIN отговаря на merge.', 'And JOIN corresponds to merge.') }
    ],
    challenge: {
      task: L(md`В базата има таблица \`sales(product TEXT, region TEXT, amount REAL)\`. Напиши:

1. \`top_products(con, n)\` — връща списък от \`(product, общо)\` с **n-те** продукта с най-голяма обща сума, низходящо.
2. \`region_total(con, region)\` — връща общата сума за даден регион (0, ако няма продажби). Използвай **параметър \`?\`**, не f-string.

Сортирането и сумирането трябва да са в **SQL** (\`GROUP BY\`, \`ORDER BY\`, \`LIMIT\`).`, md`The database has a table \`sales(product TEXT, region TEXT, amount REAL)\`. Write:

1. \`top_products(con, n)\` — returns a list of \`(product, total)\` with the **n** products with the highest total, descending.
2. \`region_total(con, region)\` — returns the total for a region (0 if there are no sales). Use a **\`?\` parameter**, not an f-string.

The sorting and summing must happen in **SQL** (\`GROUP BY\`, \`ORDER BY\`, \`LIMIT\`).`),
      starter: py`import sqlite3

def top_products(con, n):
    return []

def region_total(con, region):
    return 0

con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE sales (product TEXT, region TEXT, amount REAL)')
con.executemany('INSERT INTO sales VALUES (?, ?, ?)', [
    ('tea', 'north', 10), ('coffee', 'north', 25), ('tea', 'south', 30),
    ('cake', 'south', 12), ('coffee', 'south', 5), ('cake', 'north', 2)])
print(top_products(con, 2))
print(region_total(con, 'south'))`,
      solution: py`import sqlite3

def top_products(con, n):
    q = '''SELECT product, SUM(amount) AS total FROM sales
           GROUP BY product ORDER BY total DESC LIMIT ?'''
    return con.execute(q, (n,)).fetchall()

def region_total(con, region):
    row = con.execute('SELECT SUM(amount) FROM sales WHERE region = ?', (region,)).fetchone()
    return row[0] or 0

con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE sales (product TEXT, region TEXT, amount REAL)')
con.executemany('INSERT INTO sales VALUES (?, ?, ?)', [
    ('tea', 'north', 10), ('coffee', 'north', 25), ('tea', 'south', 30),
    ('cake', 'south', 12), ('coffee', 'south', 5), ('cake', 'north', 2)])
print(top_products(con, 2))
print(region_total(con, 'south'))`,
      hints: ['SELECT product, SUM(amount) AS total FROM sales GROUP BY product ORDER BY total DESC LIMIT ?', L('SUM върху празно множество дава None → върни 0.', 'SUM over no rows gives None → return 0.')],
      tests: [
        { name: 'top_products', code: py`assert top_products(con, 2) == [('tea', 40.0), ('coffee', 30.0)]` },
        { name: 'region_total', code: py`assert region_total(con, 'south') == 47.0 and region_total(con, 'north') == 37.0` },
        { name: L('няма регион', 'missing region'), code: py`assert region_total(con, 'mars') == 0` },
        { name: L('инжекция', 'injection'), code: py`assert region_total(con, "x' OR '1'='1") == 0` },
        { name: L('SQL върши работата', 'SQL does the work'), code: py`up = _source.upper(); assert 'GROUP BY' in up and 'LIMIT' in up and 'sorted(' not in _source` }
      ]
    }
  }
]
