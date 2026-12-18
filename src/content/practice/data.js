// Practice tasks (★★ / ★★★) for Data City, keyed by lesson id.
// Inspired by Tuckfield "Dive Into Data Science" and Dale "Data Visualization with Python and JavaScript".
import { L, py, md } from '../i18n.js'

export default {
  stats: [
    {
      stars: 2,
      title: L('Мода и размах', 'Mode and range'),
      task: L(md`Без модула \`statistics\`: \`mode(xs)\` → най-честата стойност (при равенство — най-малката) и \`value_range(xs)\` → \`max − min\`.`, md`Without the \`statistics\` module: \`mode(xs)\` → the most frequent value (on a tie — the smallest) and \`value_range(xs)\` → \`max − min\`.`),
      hint: L('Брой с речник, после min(кандидатите с максимален брой).', 'Count with a dict, then min(the candidates with the top count).'),
      starter: py`def mode(xs):
    return None

def value_range(xs):
    return 0

print(mode([3, 1, 3, 2, 1]), value_range([3, 1, 3, 2, 1]))`,
      solution: py`def mode(xs):
    counts = {}
    for x in xs:
        counts[x] = counts.get(x, 0) + 1
    top = max(counts.values())
    return min(x for x, c in counts.items() if c == top)

def value_range(xs):
    return max(xs) - min(xs)

print(mode([3, 1, 3, 2, 1]), value_range([3, 1, 3, 2, 1]))`,
      tests: [
        { name: 'mode', code: py`assert mode([3, 1, 3, 2, 1]) == 1 and mode([5, 5, 2]) == 5` },
        { name: 'range', code: py`assert value_range([3, 1, 3, 2, 1]) == 2 and value_range([7]) == 0` },
        { name: L('без statistics', 'no statistics'), code: py`assert 'statistics' not in _source` }
      ]
    },
    {
      stars: 3,
      title: L('Квартили и отклонения', 'Quartiles and outliers'),
      task: L(md`Правилото на Тюки: стойност е **отклонение** (outlier), ако е под \`Q1 − 1.5·IQR\` или над \`Q3 + 1.5·IQR\`, където \`IQR = Q3 − Q1\`. Напиши \`outliers(xs)\` → сортиран списък с отклоненията. Квартилите вземи с \`statistics.quantiles(xs, n=4)\` (метод по подразбиране).`, md`Tukey’s rule: a value is an **outlier** if it is below \`Q1 − 1.5·IQR\` or above \`Q3 + 1.5·IQR\`, where \`IQR = Q3 − Q1\`. Write \`outliers(xs)\` → a sorted list of the outliers. Get the quartiles with \`statistics.quantiles(xs, n=4)\` (default method).`),
      hint: L('q1, _, q3 = statistics.quantiles(xs, n=4)', 'q1, _, q3 = statistics.quantiles(xs, n=4)'),
      starter: py`import statistics

def outliers(xs):
    return []

print(outliers([2100, 2300, 2250, 2400, 2200, 9800, 2150, 2350]))`,
      solution: py`import statistics

def outliers(xs):
    q1, _, q3 = statistics.quantiles(xs, n=4)
    iqr = q3 - q1
    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
    return sorted(x for x in xs if x < lo or x > hi)

print(outliers([2100, 2300, 2250, 2400, 2200, 9800, 2150, 2350]))`,
      tests: [
        { name: L('заплати', 'salaries'), code: py`assert outliers([2100, 2300, 2250, 2400, 2200, 9800, 2150, 2350]) == [9800]` },
        { name: L('двете страни', 'both sides'), code: py`assert outliers([-50, 10, 11, 12, 13, 14, 15, 16, 200]) == [-50, 200]` },
        { name: L('няма', 'none'), code: py`assert outliers([1, 2, 3, 4, 5, 6]) == []` }
      ]
    }
  ],
  pandas: [
    {
      stars: 2,
      title: L('Филтър и нова колона', 'Filter and a new column'),
      task: L(md`Даден е DataFrame с колони \`product, price, qty\`. Напиши \`big_orders(df, min_total)\` → нов DataFrame с добавена колона \`total = price·qty\`, само редовете с \`total ≥ min_total\`, сортирани по \`total\` низходящо, с нов индекс (\`reset_index(drop=True)\`).`, md`A DataFrame has columns \`product, price, qty\`. Write \`big_orders(df, min_total)\` → a new DataFrame with an added \`total = price·qty\` column, only rows with \`total ≥ min_total\`, sorted by \`total\` descending, with a fresh index (\`reset_index(drop=True)\`).`),
      hint: L("df.assign(total=df.price * df.qty) не променя оригинала.", "df.assign(total=df.price * df.qty) doesn’t change the original."),
      starter: py`import pandas as pd

def big_orders(df, min_total):
    return df

df = pd.DataFrame({'product': ['tea', 'cake', 'coffee', 'jam'],
                   'price': [4.0, 12.5, 6.0, 3.0], 'qty': [10, 2, 5, 1]})
print(big_orders(df, 25))`,
      solution: py`import pandas as pd

def big_orders(df, min_total):
    out = df.assign(total=df['price'] * df['qty'])
    out = out[out['total'] >= min_total]
    return out.sort_values('total', ascending=False).reset_index(drop=True)

df = pd.DataFrame({'product': ['tea', 'cake', 'coffee', 'jam'],
                   'price': [4.0, 12.5, 6.0, 3.0], 'qty': [10, 2, 5, 1]})
print(big_orders(df, 25))`,
      tests: [
        { name: L('редове', 'rows'), code: py`r = big_orders(df, 25); assert list(r['product']) == ['tea', 'coffee', 'cake'] and list(r['total']) == [40.0, 30.0, 25.0]` },
        { name: L('оригиналът е непроменен', 'original unchanged'), code: py`big_orders(df, 0); assert 'total' not in df.columns` },
        { name: L('индекс', 'index'), code: py`assert list(big_orders(df, 25).index) == [0, 1, 2]` }
      ]
    },
    {
      stars: 3,
      title: L('Обобщена таблица', 'Pivot table'),
      task: L(md`DataFrame с продажби има колони \`region, month, amount\`. Напиши \`pivot(df)\` → таблица с **региони за редове**, **месеци за колони** и **сбор** от \`amount\`; липсващите комбинации да са \`0\`. Използвай \`pivot_table\` или \`groupby(...).sum().unstack(fill_value=0)\`.`, md`A sales DataFrame has columns \`region, month, amount\`. Write \`pivot(df)\` → a table with **regions as rows**, **months as columns** and the **sum** of \`amount\`; missing combinations should be \`0\`. Use \`pivot_table\` or \`groupby(...).sum().unstack(fill_value=0)\`.`),
      hint: L("df.pivot_table(index='region', columns='month', values='amount', aggfunc='sum', fill_value=0)", "df.pivot_table(index='region', columns='month', values='amount', aggfunc='sum', fill_value=0)"),
      starter: py`import pandas as pd

def pivot(df):
    return df

df = pd.DataFrame({'region': ['N', 'N', 'S', 'S', 'N'],
                   'month': ['Jan', 'Feb', 'Jan', 'Jan', 'Jan'],
                   'amount': [10, 20, 5, 7, 1]})
print(pivot(df))`,
      solution: py`import pandas as pd

def pivot(df):
    return df.pivot_table(index='region', columns='month', values='amount', aggfunc='sum', fill_value=0)

df = pd.DataFrame({'region': ['N', 'N', 'S', 'S', 'N'],
                   'month': ['Jan', 'Feb', 'Jan', 'Jan', 'Jan'],
                   'amount': [10, 20, 5, 7, 1]})
print(pivot(df))`,
      tests: [
        { name: L('стойности', 'values'), code: py`p = pivot(df); assert p.loc['N', 'Jan'] == 11 and p.loc['N', 'Feb'] == 20 and p.loc['S', 'Jan'] == 12` },
        { name: L('липсващо = 0', 'missing = 0'), code: py`assert pivot(df).loc['S', 'Feb'] == 0` }
      ]
    }
  ],
  correlation: [
    {
      stars: 2,
      title: L('Ковариация', 'Covariance'),
      task: L(md`Напиши \`covariance(xs, ys)\` — **извадковата** ковариация \`Σ(x − x̄)(y − ȳ) / (n − 1)\`, без библиотеки. Положителна → растат заедно, отрицателна → едната расте, другата пада.`, md`Write \`covariance(xs, ys)\` — the **sample** covariance \`Σ(x − x̄)(y − ȳ) / (n − 1)\`, without libraries. Positive → they rise together, negative → one rises as the other falls.`),
      hint: L('mx = sum(xs) / n; my = sum(ys) / n.', 'mx = sum(xs) / n; my = sum(ys) / n.'),
      starter: py`def covariance(xs, ys):
    return 0.0

print(covariance([1, 2, 3, 4], [2, 4, 6, 9]))`,
      solution: py`def covariance(xs, ys):
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    return sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / (n - 1)

print(covariance([1, 2, 3, 4], [2, 4, 6, 9]))`,
      tests: [
        { name: L('като statistics', 'like statistics'), code: py`import statistics; xs = [1, 2, 3, 4, 7]; ys = [2, 4, 6, 9, 1]; assert abs(covariance(xs, ys) - statistics.covariance(xs, ys)) < 1e-12` },
        { name: L('знак', 'sign'), code: py`assert covariance([1, 2, 3], [3, 2, 1]) < 0 < covariance([1, 2, 3], [1, 2, 3])` }
      ]
    },
    {
      stars: 3,
      title: L('Рангова корелация на Спиърман', 'Spearman rank correlation'),
      task: L(md`Пиърсън мери **линейна** връзка и се влияе от отклонения. **Спиърман** е Пиърсън върху **ранговете** (1 = най-малкото) — мери всяка **монотонна** връзка. Напиши \`ranks(xs)\` (без повторения в данните) и \`spearman(xs, ys)\`, като използваш \`statistics.correlation\` за Пиърсън.

За \`y = x³\` Спиърман е точно 1.`, md`Pearson measures a **linear** relationship and is swayed by outliers. **Spearman** is Pearson on the **ranks** (1 = smallest) — it measures any **monotonic** relationship. Write \`ranks(xs)\` (no ties in the data) and \`spearman(xs, ys)\`, using \`statistics.correlation\` for Pearson.

For \`y = x³\` Spearman is exactly 1.`),
      hint: L('order = sorted(range(n), key=lambda i: xs[i]); r[order[k]] = k + 1.', 'order = sorted(range(n), key=lambda i: xs[i]); r[order[k]] = k + 1.'),
      starter: py`import statistics

def ranks(xs):
    return []

def spearman(xs, ys):
    return 0.0

xs = [1, 2, 3, 4, 5, 6]
print(ranks([30, 10, 20]), spearman(xs, [x ** 3 for x in xs]))`,
      solution: py`import statistics

def ranks(xs):
    r = [0] * len(xs)
    for k, i in enumerate(sorted(range(len(xs)), key=lambda i: xs[i])):
        r[i] = k + 1
    return r

def spearman(xs, ys):
    return statistics.correlation(ranks(xs), ranks(ys))

xs = [1, 2, 3, 4, 5, 6]
print(ranks([30, 10, 20]), spearman(xs, [x ** 3 for x in xs]))`,
      tests: [
        { name: 'ranks', code: py`assert ranks([30, 10, 20]) == [3, 1, 2] and ranks([]) == []` },
        { name: L('монотонна', 'monotonic'), code: py`xs = [1, 2, 3, 4, 5, 6]; assert abs(spearman(xs, [x ** 3 for x in xs]) - 1) < 1e-12 and abs(spearman(xs, [-x for x in xs]) + 1) < 1e-12` },
        { name: L('устойчива на отклонения', 'robust to outliers'), code: py`xs = [1, 2, 3, 4, 5]; ys = [2, 3, 4, 5, 1000]; assert spearman(xs, ys) == 1.0 and statistics.correlation(xs, ys) < 0.8` }
      ]
    }
  ],
  regression: [
    {
      stars: 2,
      title: L('R² — колко обяснява моделът', 'R² — how much the model explains'),
      task: L(md`Напиши \`r_squared(ys, preds)\` = \`1 − SS_res / SS_tot\`, където \`SS_res = Σ(y − ŷ)²\`, \`SS_tot = Σ(y − ȳ)²\`. 1 = перфектно, 0 = колкото средното.`, md`Write \`r_squared(ys, preds)\` = \`1 − SS_res / SS_tot\`, where \`SS_res = Σ(y − ŷ)²\`, \`SS_tot = Σ(y − ȳ)²\`. 1 = perfect, 0 = no better than the mean.`),
      hint: L('my = sum(ys) / len(ys).', 'my = sum(ys) / len(ys).'),
      starter: py`def r_squared(ys, preds):
    return 0.0

print(r_squared([1, 2, 3, 4], [1.1, 1.9, 3.2, 3.8]))`,
      solution: py`def r_squared(ys, preds):
    my = sum(ys) / len(ys)
    ss_res = sum((y - p) ** 2 for y, p in zip(ys, preds))
    ss_tot = sum((y - my) ** 2 for y in ys)
    return 1 - ss_res / ss_tot

print(r_squared([1, 2, 3, 4], [1.1, 1.9, 3.2, 3.8]))`,
      tests: [
        { name: L('перфектно', 'perfect'), code: py`assert r_squared([1, 2, 3], [1, 2, 3]) == 1` },
        { name: L('средното', 'the mean'), code: py`assert abs(r_squared([1, 2, 3], [2, 2, 2])) < 1e-12` },
        { name: L('пример', 'example'), code: py`assert abs(r_squared([1, 2, 3, 4], [1.1, 1.9, 3.2, 3.8]) - 0.98) < 1e-9` }
      ]
    },
    {
      stars: 3,
      title: L('Множествена регресия с NumPy', 'Multiple regression with NumPy'),
      task: L(md`Цената на апартамент зависи от площта **и** етажа: \`цена ≈ b₀ + b₁·площ + b₂·етаж\`. Напиши \`fit(X, y)\` → масив \`[b₀, b₁, b₂, …]\` по метода на най-малките квадрати: добави колона единици и използвай \`np.linalg.lstsq\`. После \`predict(coefs, X)\`.`, md`An apartment’s price depends on its area **and** floor: \`price ≈ b₀ + b₁·area + b₂·floor\`. Write \`fit(X, y)\` → an array \`[b₀, b₁, b₂, …]\` by least squares: add a column of ones and use \`np.linalg.lstsq\`. Then \`predict(coefs, X)\`.`),
      hint: L('A = np.column_stack([np.ones(len(X)), X]); coefs = np.linalg.lstsq(A, y, rcond=None)[0].', 'A = np.column_stack([np.ones(len(X)), X]); coefs = np.linalg.lstsq(A, y, rcond=None)[0].'),
      starter: py`import numpy as np

def fit(X, y):
    return np.zeros(np.asarray(X).shape[1] + 1)

def predict(coefs, X):
    return np.zeros(len(X))

X = np.array([[50, 1], [70, 3], [90, 2], [65, 5], [120, 4]])
y = 1000 * X[:, 0] + 3000 * X[:, 1] + 20000
print(fit(X, y))`,
      solution: py`import numpy as np

def fit(X, y):
    X = np.asarray(X, dtype=float)
    A = np.column_stack([np.ones(len(X)), X])
    return np.linalg.lstsq(A, np.asarray(y, dtype=float), rcond=None)[0]

def predict(coefs, X):
    X = np.asarray(X, dtype=float)
    return coefs[0] + X @ coefs[1:]

X = np.array([[50, 1], [70, 3], [90, 2], [65, 5], [120, 4]])
y = 1000 * X[:, 0] + 3000 * X[:, 1] + 20000
print(fit(X, y))`,
      tests: [
        { name: L('коефициенти', 'coefficients'), code: py`c = fit(X, y); assert np.allclose(c, [20000, 1000, 3000]), c` },
        { name: 'predict', code: py`c = fit(X, y); assert np.allclose(predict(c, [[100, 2]]), [126000])` }
      ]
    }
  ],
  abtest: [
    {
      stars: 2,
      title: L('Доверителен интервал', 'Confidence interval'),
      task: L(md`Напиши \`ci95(xs)\` → \`(долна, горна)\` граница на 95% доверителен интервал за средното с нормално приближение: \`x̄ ± 1.96 · s / √n\` (s = \`statistics.stdev\`).`, md`Write \`ci95(xs)\` → the \`(lower, upper)\` bounds of a 95% confidence interval for the mean with the normal approximation: \`x̄ ± 1.96 · s / √n\` (s = \`statistics.stdev\`).`),
      hint: L('half = 1.96 * statistics.stdev(xs) / math.sqrt(len(xs)).', 'half = 1.96 * statistics.stdev(xs) / math.sqrt(len(xs)).'),
      starter: py`import statistics, math

def ci95(xs):
    return (0.0, 0.0)

print(ci95([12, 15, 11, 14, 13, 16, 12, 15]))`,
      solution: py`import statistics, math

def ci95(xs):
    m = statistics.mean(xs)
    half = 1.96 * statistics.stdev(xs) / math.sqrt(len(xs))
    return (m - half, m + half)

print(ci95([12, 15, 11, 14, 13, 16, 12, 15]))`,
      tests: [
        { name: L('стойности', 'values'), code: py`lo, hi = ci95([12, 15, 11, 14, 13, 16, 12, 15]); assert abs((lo + hi) / 2 - 13.5) < 1e-12 and abs(hi - lo - 2 * 1.96 * statistics.stdev([12, 15, 11, 14, 13, 16, 12, 15]) / math.sqrt(8)) < 1e-12` },
        { name: L('стеснява се с n', 'narrows with n'), code: py`a = ci95([1, 2, 3, 4] * 2); b = ci95([1, 2, 3, 4] * 50); assert b[1] - b[0] < a[1] - a[0]` }
      ]
    },
    {
      stars: 3,
      title: L('Пермутационен тест', 'Permutation test'),
      task: L(md`Без формули: ако A и B не се различават, етикетите „A“/„B“ са случайни. Напиши \`perm_test(a, b, n=5000, seed=0)\` → p-стойност: разбъркай обединените данни n пъти (\`random.Random(seed).shuffle\`), раздели ги отново на групи със същите размери и преброй колко пъти \`|средно₁ − средно₂|\` е **≥** наблюдаваната разлика. Върни \`брой / n\`.`, md`No formulas: if A and B don’t differ, the “A”/“B” labels are random. Write \`perm_test(a, b, n=5000, seed=0)\` → a p-value: shuffle the pooled data n times (\`random.Random(seed).shuffle\`), split it again into groups of the same sizes and count how often \`|mean₁ − mean₂|\` is **≥** the observed difference. Return \`count / n\`.`),
      hint: L('pool = list(a) + list(b); след shuffle: pool[:len(a)] и pool[len(a):].', 'pool = list(a) + list(b); after shuffling: pool[:len(a)] and pool[len(a):].'),
      starter: py`import random, statistics

def perm_test(a, b, n=5000, seed=0):
    return 1.0

A = [12, 14, 11, 13, 15, 12, 14, 13]
B = [16, 18, 15, 17, 19, 16, 17, 18]
print(perm_test(A, B))`,
      solution: py`import random, statistics

def perm_test(a, b, n=5000, seed=0):
    rng = random.Random(seed)
    observed = abs(statistics.mean(a) - statistics.mean(b))
    pool = list(a) + list(b)
    k = len(a)
    hits = 0
    for _ in range(n):
        rng.shuffle(pool)
        if abs(statistics.mean(pool[:k]) - statistics.mean(pool[k:])) >= observed:
            hits += 1
    return hits / n

A = [12, 14, 11, 13, 15, 12, 14, 13]
B = [16, 18, 15, 17, 19, 16, 17, 18]
print(perm_test(A, B))`,
      tests: [
        { name: L('ясна разлика', 'clear difference'), code: py`assert perm_test([12, 14, 11, 13, 15, 12, 14, 13], [16, 18, 15, 17, 19, 16, 17, 18], n=2000) < 0.01` },
        { name: L('няма разлика', 'no difference'), code: py`assert perm_test([1, 2, 3, 4, 5], [5, 4, 3, 2, 1], n=1000) == 1.0` },
        { name: L('шум', 'noise'), code: py`p = perm_test([5, 7, 6, 8, 6], [6, 7, 7, 5, 8], n=2000); assert p > 0.3, p` }
      ]
    }
  ],
  kmeans: [
    {
      stars: 2,
      title: L('Стандартизиране', 'Standardising'),
      task: L(md`Преди k-means колоните се стандартизират. Напиши \`zscores(xs)\` → списък \`(x − x̄)/σ\` с **популационното** σ (\`statistics.pstdev\`). Ако σ = 0 → всички нули.`, md`Before k-means the columns are standardised. Write \`zscores(xs)\` → the list \`(x − x̄)/σ\` with the **population** σ (\`statistics.pstdev\`). If σ = 0 → all zeros.`),
      hint: L('m = statistics.mean(xs); s = statistics.pstdev(xs).', 'm = statistics.mean(xs); s = statistics.pstdev(xs).'),
      starter: py`import statistics

def zscores(xs):
    return xs

print(zscores([2, 4, 4, 4, 5, 5, 7, 9]))`,
      solution: py`import statistics

def zscores(xs):
    m = statistics.mean(xs)
    s = statistics.pstdev(xs)
    if s == 0:
        return [0.0] * len(xs)
    return [(x - m) / s for x in xs]

print(zscores([2, 4, 4, 4, 5, 5, 7, 9]))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert zscores([2, 4, 4, 4, 5, 5, 7, 9]) == [-1.5, -0.5, -0.5, -0.5, 0.0, 0.0, 1.0, 2.0]` },
        { name: 'σ = 0', code: py`assert zscores([3, 3, 3]) == [0.0, 0.0, 0.0]` }
      ]
    },
    {
      stars: 3,
      title: L('k-means в 2D и инерция', '2D k-means and inertia'),
      task: L(md`Напиши \`kmeans_2d(points, centroids, iters=100)\` → \`(центроиди, етикети)\`: етикетът на всяка точка е индексът на нейния центроид. После \`inertia(points, centroids, labels)\` → сборът от квадратите на разстоянията до собствения центроид.`, md`Write \`kmeans_2d(points, centroids, iters=100)\` → \`(centroids, labels)\`: each point’s label is the index of its centroid. Then \`inertia(points, centroids, labels)\` → the sum of squared distances to each point’s own centroid.`),
      hint: L('labels = [min(range(k), key=lambda j: d2(p, cent[j])) for p in points]; спри, когато етикетите не се променят.', 'labels = [min(range(k), key=lambda j: d2(p, cent[j])) for p in points]; stop when the labels stop changing.'),
      starter: py`def kmeans_2d(points, centroids, iters=100):
    return list(centroids), [0] * len(points)

def inertia(points, centroids, labels):
    return 0.0

pts = [(1, 1), (1.5, 2), (0.5, 1.5), (8, 8), (9, 8.5), (8.5, 9.5)]
cent, labels = kmeans_2d(pts, [(0, 0), (5, 5)])
print(cent, labels, inertia(pts, cent, labels))`,
      solution: py`def d2(p, q):
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2

def kmeans_2d(points, centroids, iters=100):
    cent = [tuple(map(float, c)) for c in centroids]
    labels = None
    for _ in range(iters):
        new = [min(range(len(cent)), key=lambda j: d2(p, cent[j])) for p in points]
        if new == labels:
            break
        labels = new
        for j in range(len(cent)):
            mine = [p for p, l in zip(points, labels) if l == j]
            if mine:
                cent[j] = (sum(p[0] for p in mine) / len(mine), sum(p[1] for p in mine) / len(mine))
    return cent, labels

def inertia(points, centroids, labels):
    return sum(d2(p, centroids[l]) for p, l in zip(points, labels))

pts = [(1, 1), (1.5, 2), (0.5, 1.5), (8, 8), (9, 8.5), (8.5, 9.5)]
cent, labels = kmeans_2d(pts, [(0, 0), (5, 5)])
print(cent, labels, inertia(pts, cent, labels))`,
      tests: [
        { name: L('етикети', 'labels'), code: py`c, l = kmeans_2d(pts, [(0, 0), (5, 5)]); assert l == [0, 0, 0, 1, 1, 1]` },
        { name: L('центроиди', 'centroids'), code: py`c, l = kmeans_2d(pts, [(0, 0), (5, 5)]); assert abs(c[0][0] - 1) < 1e-9 and abs(c[1][1] - 26 / 3) < 1e-9` },
        { name: L('инерция', 'inertia'), code: py`assert abs(inertia([(0, 0), (2, 0)], [(1, 0)], [0, 0]) - 2) < 1e-12` }
      ]
    }
  ],
  sql: [
    {
      stars: 2,
      title: L('Средни оценки', 'Average grades'),
      task: L(md`Таблица \`grades(student TEXT, subject TEXT, grade REAL)\`. Напиши \`averages(con)\` → списък от \`(student, средна)\`, подреден по средна **низходящо**, после по име, със средната закръглена до 2 знака (\`ROUND(AVG(grade), 2)\`). Само SQL.`, md`Table \`grades(student TEXT, subject TEXT, grade REAL)\`. Write \`averages(con)\` → a list of \`(student, average)\` ordered by average **descending**, then by name, with the average rounded to 2 places (\`ROUND(AVG(grade), 2)\`). SQL only.`),
      hint: L('SELECT student, ROUND(AVG(grade), 2) AS avg FROM grades GROUP BY student ORDER BY avg DESC, student', 'SELECT student, ROUND(AVG(grade), 2) AS avg FROM grades GROUP BY student ORDER BY avg DESC, student'),
      starter: py`import sqlite3

def averages(con):
    return []

con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE grades (student TEXT, subject TEXT, grade REAL)')
con.executemany('INSERT INTO grades VALUES (?, ?, ?)', [
    ('Ana', 'math', 6), ('Ana', 'art', 5), ('Bob', 'math', 4), ('Bob', 'art', 6),
    ('Cid', 'math', 5.5), ('Cid', 'art', 5.5), ('Dan', 'math', 3)])
print(averages(con))`,
      solution: py`import sqlite3

def averages(con):
    q = '''SELECT student, ROUND(AVG(grade), 2) AS avg FROM grades
           GROUP BY student ORDER BY avg DESC, student'''
    return con.execute(q).fetchall()

con = sqlite3.connect(':memory:')
con.execute('CREATE TABLE grades (student TEXT, subject TEXT, grade REAL)')
con.executemany('INSERT INTO grades VALUES (?, ?, ?)', [
    ('Ana', 'math', 6), ('Ana', 'art', 5), ('Bob', 'math', 4), ('Bob', 'art', 6),
    ('Cid', 'math', 5.5), ('Cid', 'art', 5.5), ('Dan', 'math', 3)])
print(averages(con))`,
      tests: [
        { name: 'averages', code: py`assert averages(con) == [('Ana', 5.5), ('Cid', 5.5), ('Bob', 5.0), ('Dan', 3.0)]` },
        { name: 'SQL', code: py`assert 'GROUP BY' in _source.upper() and 'sorted(' not in _source` }
      ]
    },
    {
      stars: 3,
      title: L('LEFT JOIN: кой не е поръчвал?', 'LEFT JOIN: who never ordered?'),
      task: L(md`Таблици \`customers(id, name)\` и \`orders(id, customer_id, total)\`. Напиши:
1. \`spend(con)\` → \`(name, брой_поръчки, сума)\` за **всеки** клиент (и без поръчки: 0 и 0), по сума низходящо, после по име. Подсказка: \`LEFT JOIN\` + \`COALESCE\`.
2. \`never_ordered(con)\` → сортиран списък с имената на клиентите без поръчки.`, md`Tables \`customers(id, name)\` and \`orders(id, customer_id, total)\`. Write:
1. \`spend(con)\` → \`(name, order_count, total)\` for **every** customer (those with no orders too: 0 and 0), by total descending, then by name. Hint: \`LEFT JOIN\` + \`COALESCE\`.
2. \`never_ordered(con)\` → a sorted list of the names of customers with no orders.`),
      hint: L('COUNT(o.id) брои само съвпаденията; COALESCE(SUM(o.total), 0) заменя NULL с 0; „без поръчки“: WHERE o.id IS NULL.', 'COUNT(o.id) counts only matches; COALESCE(SUM(o.total), 0) replaces NULL with 0; “no orders”: WHERE o.id IS NULL.'),
      starter: py`import sqlite3

def spend(con):
    return []

def never_ordered(con):
    return []

con = sqlite3.connect(':memory:')
con.executescript('''
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL);
INSERT INTO customers VALUES (1, 'Ana'), (2, 'Bob'), (3, 'Cid'), (4, 'Dea');
INSERT INTO orders VALUES (1, 1, 30), (2, 1, 20), (3, 3, 70), (4, 1, 5);
''')
print(spend(con), never_ordered(con))`,
      solution: py`import sqlite3

def spend(con):
    q = '''SELECT c.name, COUNT(o.id) AS n, COALESCE(SUM(o.total), 0) AS total
           FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
           GROUP BY c.id ORDER BY total DESC, c.name'''
    return con.execute(q).fetchall()

def never_ordered(con):
    q = '''SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
           WHERE o.id IS NULL ORDER BY c.name'''
    return [row[0] for row in con.execute(q)]

con = sqlite3.connect(':memory:')
con.executescript('''
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL);
INSERT INTO customers VALUES (1, 'Ana'), (2, 'Bob'), (3, 'Cid'), (4, 'Dea');
INSERT INTO orders VALUES (1, 1, 30), (2, 1, 20), (3, 3, 70), (4, 1, 5);
''')
print(spend(con), never_ordered(con))`,
      tests: [
        { name: 'spend', code: py`assert spend(con) == [('Cid', 1, 70.0), ('Ana', 3, 55.0), ('Bob', 0, 0), ('Dea', 0, 0)], spend(con)` },
        { name: 'never_ordered', code: py`assert never_ordered(con) == ['Bob', 'Dea']` },
        { name: 'JOIN', code: py`assert 'LEFT JOIN' in _source.upper()` }
      ]
    }
  ],
  dataviz: [
    {
      stars: 2,
      title: L('Хистограма на ръка', 'A histogram by hand'),
      task: L(md`Напиши \`histogram(xs, bins, lo, hi)\` → списък с броя стойности във всеки от \`bins\` равни интервала между lo и hi. Стойност точно равна на hi отива в **последния** интервал; стойности извън [lo, hi] се пренебрегват. (Така работи \`plt.hist\`.)`, md`Write \`histogram(xs, bins, lo, hi)\` → a list with the number of values in each of \`bins\` equal intervals between lo and hi. A value exactly equal to hi goes into the **last** interval; values outside [lo, hi] are ignored. (This is how \`plt.hist\` works.)`),
      hint: L('i = int((x − lo) / width); ако i == bins → i = bins − 1.', 'i = int((x − lo) / width); if i == bins → i = bins − 1.'),
      starter: py`def histogram(xs, bins, lo, hi):
    return [0] * bins

print(histogram([1, 2, 2, 3, 5, 7, 9, 10], 3, 0, 10))`,
      solution: py`def histogram(xs, bins, lo, hi):
    counts = [0] * bins
    width = (hi - lo) / bins
    for x in xs:
        if lo <= x <= hi:
            i = min(int((x - lo) / width), bins - 1)
            counts[i] += 1
    return counts

print(histogram([1, 2, 2, 3, 5, 7, 9, 10], 3, 0, 10))`,
      tests: [
        { name: L('пример', 'example'), code: py`assert histogram([1, 2, 2, 3, 5, 7, 9, 10], 3, 0, 10) == [4, 1, 3]` },
        { name: L('извън', 'outside'), code: py`assert histogram([-1, 0, 11, 5], 2, 0, 10) == [1, 1]` },
        { name: L('като numpy', 'like numpy'), code: py`import numpy as np, random; r = random.Random(0); xs = [r.uniform(0, 1) for _ in range(500)]; assert histogram(xs, 7, 0, 1) == list(np.histogram(xs, 7, (0, 1))[0])` }
      ]
    },
    {
      stars: 3,
      title: L('Пълзяща средна', 'Moving average'),
      task: L(md`Шумните времеви редове се изглаждат с **пълзяща средна**. Напиши \`moving_average(xs, k)\` → списък с дължина \`len(xs) − k + 1\`: средното на всеки прозорец от k последователни стойности, за **O(n)** (пази текущ сбор, не сумирай всеки прозорец наново). После начертай оригинала и изгладената линия с matplotlib.`, md`Noisy time series are smoothed with a **moving average**. Write \`moving_average(xs, k)\` → a list of length \`len(xs) − k + 1\`: the mean of each window of k consecutive values, in **O(n)** (keep a running sum rather than summing each window again). Then plot the original and the smoothed line with matplotlib.`),
      hint: L('s = sum(xs[:k]); за i от k нататък: s += xs[i] − xs[i − k].', 's = sum(xs[:k]); for i from k on: s += xs[i] − xs[i − k].'),
      starter: py`import random
import matplotlib.pyplot as plt

def moving_average(xs, k):
    return []

rng = random.Random(1)
xs = [i / 10 + rng.gauss(0, 1) for i in range(100)]
plt.plot(xs, alpha=0.5)
plt.plot(range(6, 100), moving_average(xs, 7))
plt.show()`,
      solution: py`import random
import matplotlib.pyplot as plt

def moving_average(xs, k):
    if k > len(xs):
        return []
    s = sum(xs[:k])
    out = [s / k]
    for i in range(k, len(xs)):
        s += xs[i] - xs[i - k]
        out.append(s / k)
    return out

rng = random.Random(1)
xs = [i / 10 + rng.gauss(0, 1) for i in range(100)]
plt.plot(xs, alpha=0.5, label='raw')
plt.plot(range(6, 100), moving_average(xs, 7), lw=2, label='k = 7')
plt.legend(); plt.show()`,
      tests: [
        { name: L('пример', 'example'), code: py`assert moving_average([1, 2, 3, 4, 5], 2) == [1.5, 2.5, 3.5, 4.5] and moving_average([1, 2, 3], 3) == [2.0]` },
        { name: L('дълъг ред', 'a long series'), code: py`import numpy as np; r = random.Random(2); xs = [r.random() for _ in range(5000)]; assert np.allclose(moving_average(xs, 50), np.convolve(xs, np.ones(50) / 50, 'valid'))` },
        { name: L('прекалено голямо k', 'k too large'), code: py`assert moving_average([1, 2], 5) == []` }
      ]
    }
  ]
}
