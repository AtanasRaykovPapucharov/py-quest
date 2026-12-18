// Extra maths lessons: probability, optimisation & gradient descent
// Sources: Rayfield ch. 6 "Optimization Techniques for Business Strategy", ch. 7 "Probability and Statistics";
// Gingrich §5.1 "Basic Probability and Statistics"; McIntyre ch. 8 "Machine Learning from Scratch" (Gradient Descent)
import { L, py, md } from '../i18n.js'

export default [
  {
    after: 'integrals',
    id: 'probability',
    title: L('Зарове и вероятности', 'Dice and probabilities'),
    emoji: '🎰',
    xp: 90,
    source: L('Rayfield, гл. 7 (Random Variables and Distributions, The Most Common Business Distributions); Gingrich, §5.1 „Basic Probability and Statistics“', 'Rayfield, ch. 7 (Random Variables and Distributions, The Most Common Business Distributions); Gingrich, §5.1 “Basic Probability and Statistics”'),
    theory: L(md`
**Вероятността** е число от 0 (невъзможно) до 1 (сигурно). При честен зар \`P(6) = 1/6\`. Вероятността на събитие с равновъзможни изходи е *благоприятни / всички*.

### Основни правила
- **Допълнение**: \`P(не A) = 1 − P(A)\`. Вероятност поне една шестица в 4 хвърляния: \`1 − (5/6)⁴ ≈ 0.518\`.
- **Независими събития**: \`P(A и B) = P(A)·P(B)\`.
- **Несъвместими събития**: \`P(A или B) = P(A) + P(B)\`.

### Случайни величини и разпределения
**Случайната величина** приписва число на всеки изход (сборът на два зара, броят клиенти за час). **Разпределението** казва колко вероятна е всяка стойност. Rayfield разделя:
- **дискретни** — броими стойности: равномерно (зар), **биномно**, **Поасоново** (брой събития за интервал — обаждания, повреди);
- **непрекъснати** — всякакви реални стойности: равномерно, **нормално** (камбана), **експоненциално** (време до следващо събитие).

### Биномно разпределение
n независими опита, всеки успешен с вероятност p. Вероятността за точно k успеха:
~~~
P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ        C(n, k) = n! / (k!(n − k)!)
~~~
\`C(n, k)\` (в Python: \`math.comb\`) е броят начини да избереш кои k опита са успешни.

### Очаквана стойност и дисперсия
- **Очаквана стойност** \`E[X] = Σ x·P(x)\` — „средното в дългосрочен план“. За зар: 3.5. За биномно: \`n·p\`.
- **Дисперсия** \`Var[X] = Σ (x − E[X])²·P(x)\`; за биномно: \`n·p·(1−p)\`.

### Два велики закона
- **Закон за големите числа**: средното от много опити клони към очакваната стойност — затова казината винаги печелят в дългосрочен план.
- **Централна гранична теорема**: сборът (или средното) на много независими величини е приблизително **нормално** разпределен, каквото и да е изходното разпределение. Затова камбаната е навсякъде — и затова t-тестът от Града на данните работи.

### В Python
\`random.random()\`, \`random.randint\`, \`random.gauss\`; \`statistics.NormalDist(μ, σ)\` дава \`pdf\`, \`cdf\` и квантили; в SciPy — \`scipy.stats\` с десетки разпределения.

### Научи повече
- [Seeing Theory — визуално въведение във вероятностите](https://seeing-theory.brown.edu/)
- [Биномно разпределение (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_distribution)
- [statistics.NormalDist](https://docs.python.org/3/library/statistics.html#normaldist-objects)
`, md`
**Probability** is a number from 0 (impossible) to 1 (certain). For a fair die \`P(6) = 1/6\`. With equally likely outcomes, the probability of an event is *favourable / all*.

### Basic rules
- **Complement**: \`P(not A) = 1 − P(A)\`. The chance of at least one six in 4 throws: \`1 − (5/6)⁴ ≈ 0.518\`.
- **Independent events**: \`P(A and B) = P(A)·P(B)\`.
- **Mutually exclusive events**: \`P(A or B) = P(A) + P(B)\`.

### Random variables and distributions
A **random variable** assigns a number to each outcome (the sum of two dice, customers per hour). A **distribution** says how likely each value is. Rayfield distinguishes:
- **discrete** — countable values: uniform (a die), **binomial**, **Poisson** (events per interval — calls, failures);
- **continuous** — any real value: uniform, **normal** (the bell curve), **exponential** (time until the next event).

### The binomial distribution
n independent trials, each succeeding with probability p. The probability of exactly k successes:
~~~
P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ        C(n, k) = n! / (k!(n − k)!)
~~~
\`C(n, k)\` (in Python: \`math.comb\`) is the number of ways to choose which k trials succeed.

### Expected value and variance
- **Expected value** \`E[X] = Σ x·P(x)\` — “the long-run average”. For a die: 3.5. For a binomial: \`n·p\`.
- **Variance** \`Var[X] = Σ (x − E[X])²·P(x)\`; for a binomial: \`n·p·(1−p)\`.

### Two great laws
- **Law of large numbers**: the average of many trials approaches the expected value — which is why casinos always win in the long run.
- **Central limit theorem**: the sum (or mean) of many independent variables is approximately **normal**, whatever the original distribution. That’s why the bell curve is everywhere — and why the t-test in Data City works.

### In Python
\`random.random()\`, \`random.randint\`, \`random.gauss\`; \`statistics.NormalDist(μ, σ)\` gives \`pdf\`, \`cdf\` and quantiles; SciPy’s \`scipy.stats\` offers dozens of distributions.

### Learn more
- [Seeing Theory — a visual introduction to probability](https://seeing-theory.brown.edu/)
- [Binomial distribution (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_distribution)
- [statistics.NormalDist](https://docs.python.org/3/library/statistics.html#normaldist-objects)
`),
    example: {
      code: L(py`import random
from collections import Counter
from statistics import NormalDist
import matplotlib.pyplot as plt

rng = random.Random(7)
# Закон за големите числа: средно от зарове → 3.5
for n in [10, 1000, 100_000]:
    print(f'{n:>7} хвърляния: средно {sum(rng.randint(1, 6) for _ in range(n)) / n:.3f}')

# ЦГТ: сбор от 10 зара изглежда като камбана
sums = [sum(rng.randint(1, 6) for _ in range(10)) for _ in range(20_000)]
c = Counter(sums)
xs = sorted(c)
plt.bar(xs, [c[x] / len(sums) for x in xs], label='сбор от 10 зара')
nd = NormalDist(35, (10 * 35 / 12) ** 0.5)
plt.plot(xs, [nd.pdf(x) for x in xs], 'r', label='нормално разпределение')
plt.legend(); plt.title('Централна гранична теорема'); plt.show()
print('P(сбор ≤ 30) ≈', round(nd.cdf(30.5), 3))`, py`import random
from collections import Counter
from statistics import NormalDist
import matplotlib.pyplot as plt

rng = random.Random(7)
# Law of large numbers: the mean of dice rolls → 3.5
for n in [10, 1000, 100_000]:
    print(f'{n:>7} rolls: mean {sum(rng.randint(1, 6) for _ in range(n)) / n:.3f}')

# CLT: the sum of 10 dice looks like a bell
sums = [sum(rng.randint(1, 6) for _ in range(10)) for _ in range(20_000)]
c = Counter(sums)
xs = sorted(c)
plt.bar(xs, [c[x] / len(sums) for x in xs], label='sum of 10 dice')
nd = NormalDist(35, (10 * 35 / 12) ** 0.5)
plt.plot(xs, [nd.pdf(x) for x in xs], 'r', label='normal distribution')
plt.legend(); plt.title('Central limit theorem'); plt.show()
print('P(sum ≤ 30) ≈', round(nd.cdf(30.5), 3))`)
    },
    quiz: [
      { q: L('Каква е вероятността за поне една шестица в 2 хвърляния?', 'What is the probability of at least one six in 2 throws?'), options: ['1/3', '11/36', '1/6', '2/6'], answer: 1, explain: L('1 − (5/6)² = 1 − 25/36 = 11/36.', '1 − (5/6)² = 1 − 25/36 = 11/36.') },
      { q: L('Каква е очакваната стойност на честен зар?', 'What is the expected value of a fair die?'), options: ['3', '3.5', '4', '6'], answer: 1, explain: L('(1+2+3+4+5+6)/6 = 3.5.', '(1+2+3+4+5+6)/6 = 3.5.') },
      { q: L('Кое разпределение описва брой обаждания за час?', 'Which distribution describes the number of calls per hour?'), options: [L('Нормално', 'Normal'), L('Поасоново', 'Poisson'), L('Равномерно непрекъснато', 'Continuous uniform'), L('Експоненциално', 'Exponential')], answer: 1, explain: L('Поасон брои събития за интервал; експоненциалното — времето между тях.', 'Poisson counts events per interval; the exponential describes the time between them.') },
      { q: L('Какво казва централната гранична теорема?', 'What does the central limit theorem say?'), options: [L('Всички данни са нормални', 'All data are normal'), L('Средното на много независими величини е приблизително нормално', 'The mean of many independent variables is approximately normal'), L('Вероятностите са между 0 и 1', 'Probabilities lie between 0 and 1'), L('Заровете са честни', 'Dice are fair')], answer: 1, explain: L('Независимо от изходното разпределение.', 'Whatever the original distribution.') }
    ],
    challenge: {
      task: L(md`Напиши:
1. \`binomial_pmf(k, n, p)\` — вероятността за точно k успеха от n опита (използвай \`math.comb\`).
2. \`expected_value(dist)\` — очакваната стойност на дискретно разпределение, дадено като речник \`{стойност: вероятност}\`.

\`binomial_pmf(2, 4, 0.5)\` → \`0.375\`; \`expected_value({1: 0.5, 3: 0.5})\` → \`2.0\``, md`Write:
1. \`binomial_pmf(k, n, p)\` — the probability of exactly k successes in n trials (use \`math.comb\`).
2. \`expected_value(dist)\` — the expected value of a discrete distribution given as a dict \`{value: probability}\`.

\`binomial_pmf(2, 4, 0.5)\` → \`0.375\`; \`expected_value({1: 0.5, 3: 0.5})\` → \`2.0\``),
      starter: py`import math

def binomial_pmf(k, n, p):
    return 0.0

def expected_value(dist):
    return 0.0

print(binomial_pmf(2, 4, 0.5))
print(expected_value({x: 1/6 for x in range(1, 7)}))`,
      solution: py`import math

def binomial_pmf(k, n, p):
    return math.comb(n, k) * p ** k * (1 - p) ** (n - k)

def expected_value(dist):
    return sum(x * p for x, p in dist.items())

print(binomial_pmf(2, 4, 0.5))
print(expected_value({x: 1/6 for x in range(1, 7)}))`,
      hints: ['math.comb(n, k) * p ** k * (1 - p) ** (n - k)', L('Сбор от x * p за всички двойки в dist.items().', 'The sum of x * p over all pairs in dist.items().')],
      tests: [
        { name: 'binomial_pmf(2, 4, 0.5)', code: py`assert abs(binomial_pmf(2, 4, 0.5) - 0.375) < 1e-12` },
        { name: L('сборът е 1', 'sums to 1'), code: py`assert abs(sum(binomial_pmf(k, 10, 0.3) for k in range(11)) - 1) < 1e-12` },
        { name: L('зар → 3.5', 'die → 3.5'), code: py`assert abs(expected_value({x: 1/6 for x in range(1, 7)}) - 3.5) < 1e-12` },
        { name: 'E = n·p', code: py`ev = expected_value({k: binomial_pmf(k, 8, 0.25) for k in range(9)}); assert abs(ev - 2) < 1e-12` }
      ]
    }
  },
  {
    after: 'probability',
    id: 'optimization',
    title: L('Към дъното на долината', 'Down to the valley floor'),
    emoji: '⛷️',
    xp: 100,
    source: L('Rayfield, гл. 6 „Optimization Techniques for Business Strategy“ (A Framework…, Local vs. Global Optima); McIntyre, гл. 8 „Machine Learning from Scratch“ (Gradients, Gradient Descent)', 'Rayfield, ch. 6 “Optimization Techniques for Business Strategy” (A Framework…, Local vs. Global Optima); McIntyre, ch. 8 “Machine Learning from Scratch” (Gradients, Gradient Descent)'),
    theory: L(md`
**Оптимизацията** търси най-доброто: най-голяма печалба, най-малък разход, най-малка грешка на модел. Rayfield предлага рамка в четири стъпки:
1. **Решения** (променливи) — какво можеш да избираш: цена, количество, тегла на модел.
2. **Целева функция** — какво максимизираш или минимизираш.
3. **Ограничения** — бюджет, капацитет, минимални количества.
4. **Решаване** — аналитично или числено (в Python: \`scipy.optimize\`).

### Минимум и производна
В минимума (или максимума) на гладка функция наклонът е **нула**: \`f'(x) = 0\`. В много измерения ролята на производната играе **градиентът** ∇f — векторът от частните производни. Той сочи посоката на **най-стръмно изкачване**.

### Градиентно спускане
Представи си, че си в мъгла на планински склон и искаш да стигнеш дъното. Опипваш наклона под краката си и правиш крачка **надолу**. Повтаряш. Формално (McIntyre отбелязва, че прилича на метода на Ойлер):
~~~
x ← x − α · ∇f(x)
~~~
**α (скорост на учене, learning rate)** е големината на крачката:
- твърде малка → бавно пълзене;
- твърде голяма → прескачаш дъното, осцилираш или „експлодираш“;
- правилна → бързо сближаване.

Спираш, когато градиентът е почти нулев или след фиксиран брой стъпки.

### Локален срещу глобален минимум
Ако функцията има много „долини“, спускането стига до **най-близката** — локален минимум, който може да не е най-добрият (Rayfield). Помага пускане от няколко начални точки или по-умни методи.

### Защо е толкова важно
Обучението на почти всеки модел в машинното обучение — от линейна регресия до езиковите модели с милиарди параметри — е **градиентно спускане**, което минимизира грешката. Варианти като **стохастично** спускане (SGD) и **Adam** работят с малки порции данни. Ще го използваш отново в боса на Кулата на AI.

### Научи повече
- [3Blue1Brown — Gradient descent, how neural networks learn](https://www.3blue1brown.com/lessons/gradient-descent)
- [Gradient descent (Wikipedia)](https://en.wikipedia.org/wiki/Gradient_descent)
- [scipy.optimize — Optimization tutorial](https://docs.scipy.org/doc/scipy/tutorial/optimize.html)
`, md`
**Optimisation** looks for the best: the largest profit, the lowest cost, the smallest model error. Rayfield proposes a four-step framework:
1. **Decisions** (variables) — what you can choose: price, quantity, model weights.
2. **Objective function** — what you maximise or minimise.
3. **Constraints** — budget, capacity, minimum quantities.
4. **Solve** — analytically or numerically (in Python: \`scipy.optimize\`).

### Minimum and derivative
At the minimum (or maximum) of a smooth function the slope is **zero**: \`f'(x) = 0\`. In many dimensions the role of the derivative is played by the **gradient** ∇f — the vector of partial derivatives. It points in the direction of **steepest ascent**.

### Gradient descent
Imagine you are on a foggy mountainside and want to reach the bottom. You feel the slope under your feet and step **downhill**. Repeat. Formally (McIntyre notes it looks a lot like Euler’s method):
~~~
x ← x − α · ∇f(x)
~~~
**α (the learning rate)** is the size of the step:
- too small → a slow crawl;
- too large → you overshoot the bottom, oscillate or “blow up”;
- just right → fast convergence.

Stop when the gradient is almost zero or after a fixed number of steps.

### Local versus global minimum
If the function has many “valleys”, descent reaches the **nearest** one — a local minimum that may not be the best (Rayfield). Starting from several points, or smarter methods, help.

### Why it matters so much
Training almost every machine-learning model — from linear regression to language models with billions of parameters — is **gradient descent** minimising the error. Variants such as **stochastic** descent (SGD) and **Adam** work on small batches of data. You’ll use it again in the AI Tower’s boss.

### Learn more
- [3Blue1Brown — Gradient descent, how neural networks learn](https://www.3blue1brown.com/lessons/gradient-descent)
- [Gradient descent (Wikipedia)](https://en.wikipedia.org/wiki/Gradient_descent)
- [scipy.optimize — Optimization tutorial](https://docs.scipy.org/doc/scipy/tutorial/optimize.html)
`),
    example: {
      code: L(py`import matplotlib.pyplot as plt

f = lambda x: (x - 3) ** 2 + 1
df = lambda x: 2 * (x - 3)

xs = [i / 20 for i in range(-20, 141)]
plt.plot(xs, [f(x) for x in xs], 'k', lw=1)
for lr, color in [(0.1, 'tab:green'), (0.9, 'tab:orange'), (1.05, 'tab:red')]:
    x, path = -0.5, []
    for _ in range(12):
        path.append(x)
        x = x - lr * df(x)
    plt.plot(path, [f(p) for p in path], 'o-', c=color, ms=4, label=f'α = {lr}')
    print(f'α = {lr}: след 12 стъпки x = {x:.4f}')
plt.ylim(0, 20); plt.legend(); plt.title('Градиентно спускане при различна скорост на учене')
plt.show()`, py`import matplotlib.pyplot as plt

f = lambda x: (x - 3) ** 2 + 1
df = lambda x: 2 * (x - 3)

xs = [i / 20 for i in range(-20, 141)]
plt.plot(xs, [f(x) for x in xs], 'k', lw=1)
for lr, color in [(0.1, 'tab:green'), (0.9, 'tab:orange'), (1.05, 'tab:red')]:
    x, path = -0.5, []
    for _ in range(12):
        path.append(x)
        x = x - lr * df(x)
    plt.plot(path, [f(p) for p in path], 'o-', c=color, ms=4, label=f'α = {lr}')
    print(f'α = {lr}: after 12 steps x = {x:.4f}')
plt.ylim(0, 20); plt.legend(); plt.title('Gradient descent with different learning rates')
plt.show()`)
    },
    quiz: [
      { q: L('Накъде сочи градиентът?', 'Where does the gradient point?'), options: [L('Към най-стръмното спускане', 'Steepest descent'), L('Към най-стръмното изкачване', 'Steepest ascent'), L('Към нулата', 'Towards zero'), L('Перпендикулярно на всичко', 'Perpendicular to everything')], answer: 1, explain: L('Затова при спускане вадим градиента.', 'That’s why descent subtracts the gradient.') },
      { q: L('Какво става при твърде голяма скорост на учене?', 'What happens with too large a learning rate?'), options: [L('По-точен резултат', 'A more accurate result'), L('Прескачане, осцилации или разминаване', 'Overshooting, oscillation or divergence'), L('Нищо', 'Nothing'), L('Бавно пълзене', 'A slow crawl')], answer: 1, explain: L('Крачката е по-голяма от долината.', 'The step is bigger than the valley.') },
      { q: L('Какво е локален минимум?', 'What is a local minimum?'), options: [L('Най-ниската точка изобщо', 'The lowest point overall'), L('Дъно на долина, което може да не е най-ниското', 'A valley floor that may not be the lowest'), L('Точка, където f = 0', 'A point where f = 0'), L('Максимум', 'A maximum')], answer: 1, explain: L('Градиентното спускане може да „заседне“ там.', 'Gradient descent can get stuck there.') },
      { q: L('Каква е стойността на f\u2032(x) в минимума на гладка функция?', 'What is f\u2032(x) at the minimum of a smooth function?'), options: ['0', '1', '-1', '∞'], answer: 0, explain: L('Допирателната е хоризонтална.', 'The tangent is horizontal.') }
    ],
    challenge: {
      task: L(md`Напиши \`gradient_descent(grad, x0, lr, steps)\`, където \`x0\` е **списък** (вектор), а \`grad(x)\` връща списък с градиента. Направи \`steps\` стъпки \`x ← x − lr·grad(x)\` и върни крайния \`x\` (списък).

Тест: за \`f(x, y) = (x − 3)² + (y + 1)²\` минимумът е в \`(3, −1)\`.`, md`Write \`gradient_descent(grad, x0, lr, steps)\`, where \`x0\` is a **list** (a vector) and \`grad(x)\` returns the gradient as a list. Take \`steps\` steps \`x ← x − lr·grad(x)\` and return the final \`x\` (a list).

Test: for \`f(x, y) = (x − 3)² + (y + 1)²\` the minimum is at \`(3, −1)\`.`),
      starter: py`def gradient_descent(grad, x0, lr, steps):
    x = list(x0)
    return x

grad = lambda v: [2 * (v[0] - 3), 2 * (v[1] + 1)]
print(gradient_descent(grad, [0, 0], 0.1, 100))`,
      solution: py`def gradient_descent(grad, x0, lr, steps):
    x = list(x0)
    for _ in range(steps):
        g = grad(x)
        x = [xi - lr * gi for xi, gi in zip(x, g)]
    return x

grad = lambda v: [2 * (v[0] - 3), 2 * (v[1] + 1)]
print(gradient_descent(grad, [0, 0], 0.1, 100))`,
      hints: [L('Във всяка стъпка: g = grad(x), после нов списък [xi - lr * gi ...].', 'Each step: g = grad(x), then a new list [xi - lr * gi ...].')],
      tests: [
        { name: '(3, -1)', code: py`x = gradient_descent(lambda v: [2 * (v[0] - 3), 2 * (v[1] + 1)], [0, 0], 0.1, 200); assert abs(x[0] - 3) < 1e-6 and abs(x[1] + 1) < 1e-6, x` },
        { name: L('една стъпка', 'one step'), code: py`assert gradient_descent(lambda v: [2 * v[0]], [1.0], 0.25, 1) == [0.5]` },
        { name: L('не мутира x0', 'x0 unchanged'), code: py`x0 = [5.0]; gradient_descent(lambda v: [2 * v[0]], x0, 0.1, 10); assert x0 == [5.0]` },
        { name: L('връща списък', 'returns a list'), code: py`assert isinstance(gradient_descent(lambda v: [0.0], [1.0], 0.1, 3), list)` }
      ]
    }
  }
]
