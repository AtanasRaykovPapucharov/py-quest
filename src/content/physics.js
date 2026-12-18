// Свят 3 — Изчислителна физика
// Източници: D. Gingrich „Computational Physics Using Python“ (2026);
// N. McIntyre „Learn Calculus with Python“ (гл. 5 — Euler, гравитация, n тела)
const py = String.raw

export default {
  id: 'physics',
  title: 'Лабораторията',
  subtitle: 'Движение, диференциални уравнения, Монте Карло, орбити',
  icon: 'science',
  emoji: '⚛️',
  color: '#b388ff',
  unlockStars: 12,
  books: ['D. Gingrich — Computational Physics Using Python (2026)', 'N. McIntyre — Learn Calculus with Python (2027)'],
  levels: [
    {
      id: 'kinematics',
      title: 'Свободно падане и снаряди',
      emoji: '🎯',
      xp: 70,
      source: 'McIntyre, гл. 5 „Simulating Surface Gravity“',
      theory: `
Движение с **постоянно ускорение** (гравитация g ≈ 9.81 m/s²):

\`\`\`
v(t) = v₀ + a·t
x(t) = x₀ + v₀·t + ½·a·t²
\`\`\`

**Свободно падане** от височина h: от h = ½·g·t² следва \`t = √(2h / g)\`.

**Хвърляне под ъгъл** θ с начална скорост v (без въздушно съпротивление):
- компоненти: \`vx = v·cos θ\`, \`vy = v·sin θ\`
- време на полета: \`T = 2·vy / g\`
- далечина: \`R = v²·sin(2θ) / g\` — максимална при **45°**

В Python ъглите за \`math.sin\` и \`math.cos\` са в **радиани**: \`math.radians(45)\`.
`,
      example: {
        code: py`import math
import matplotlib.pyplot as plt

g = 9.81
v = 20
for angle in [15, 30, 45, 60, 75]:
    th = math.radians(angle)
    T = 2 * v * math.sin(th) / g
    ts = [T * i / 50 for i in range(51)]
    xs = [v * math.cos(th) * t for t in ts]
    ys = [v * math.sin(th) * t - 0.5 * g * t * t for t in ts]
    plt.plot(xs, ys, label=f'{angle}°')
    print(f'{angle:2}°: далечина {v*v*math.sin(2*th)/g:6.2f} m')

plt.xlabel('x, m'); plt.ylabel('y, m'); plt.legend(); plt.grid(True)
plt.title('Траектории при v = 20 m/s')
plt.show()`
      },
      quiz: [
        { q: 'При какъв ъгъл далечината на хвърляне е максимална (без съпротивление)?', options: ['30°', '45°', '60°', '90°'], answer: 1, explain: 'sin(2θ) е максимален при 2θ = 90°.' },
        { q: 'Какви единици очаква math.sin?', options: ['Градуси', 'Радиани', 'Обороти', 'Каквито искаш'], answer: 1, explain: 'Преобразувай с math.radians().' },
        { q: 'Колко време пада тяло от 20 m (g ≈ 10)?', options: ['1 s', '2 s', '4 s', '0.5 s'], answer: 1, explain: 't = √(2·20/10) = √4 = 2 s.' }
      ],
      challenge: {
        task: `Напиши две функции (g по подразбиране 9.81):

1. \`fall_time(h, g=9.81)\` — време за свободно падане от височина h.
2. \`projectile_range(v, angle_deg, g=9.81)\` — далечина на снаряд, хвърлен под ъгъл в **градуси**.`,
        starter: py`import math

def fall_time(h, g=9.81):
    return 0

def projectile_range(v, angle_deg, g=9.81):
    return 0

print(fall_time(20, g=10))
print(projectile_range(20, 45))`,
        solution: py`import math

def fall_time(h, g=9.81):
    return math.sqrt(2 * h / g)

def projectile_range(v, angle_deg, g=9.81):
    return v * v * math.sin(2 * math.radians(angle_deg)) / g

print(fall_time(20, g=10))
print(projectile_range(20, 45))`,
        hints: ['t = √(2h/g) → math.sqrt(2 * h / g)', 'R = v² · sin(2θ) / g, θ в радиани.'],
        tests: [
          { name: 'fall_time(20, g=10)', code: py`assert abs(fall_time(20, g=10) - 2) < 1e-9` },
          { name: 'fall_time(0)', code: py`assert fall_time(0) == 0` },
          { name: 'range 45°', code: py`r = projectile_range(20, 45); assert abs(r - 400/9.81) < 1e-6, f'получих {r}'` },
          { name: '30° = 60°', code: py`assert abs(projectile_range(15, 30) - projectile_range(15, 60)) < 1e-9, 'допълнителните ъгли дават еднаква далечина'` }
        ]
      }
    },
    {
      id: 'euler',
      title: 'Методът на Ойлер',
      emoji: '🪜',
      xp: 90,
      source: 'Gingrich, §3.1.1 „Euler method“; McIntyre, гл. 5 „Euler’s Method“',
      theory: `
Много физични закони са **диференциални уравнения**: казват как се *променя* величина, а не каква е тя.

Пример: охлаждане по Нютон \`dT/dt = -k (T - T_околна)\`, радиоактивен разпад \`dN/dt = -λN\`.

**Методът на Ойлер** върви с малки стъпки h:

\`\`\`
y(t + h) ≈ y(t) + h · f(t, y)
t ← t + h
\`\`\`

Това е идеята „допирателната е добро приближение за кратко време“. Методът е **първи ред**: грешката намалява пропорционално на h. Половин стъпка → половин грешка, но двойно повече изчисления.

Проверка: за \`y' = y\`, \`y(0) = 1\` точното решение е \`eᵗ\`, така че \`y(1)\` трябва да е ≈ **2.71828**.
`,
      example: {
        code: py`import math
import matplotlib.pyplot as plt

# Кафето изстива: dT/dt = -k (T - 20)
k, T, t, h = 0.1, 90.0, 0.0, 0.5
ts, Ts = [t], [T]
while t < 40:
    T = T + h * (-k * (T - 20))
    t += h
    ts.append(t); Ts.append(T)

exact = [20 + 70 * math.exp(-k * x) for x in ts]
plt.plot(ts, Ts, 'o', ms=3, label='Ойлер')
plt.plot(ts, exact, label='точно')
plt.xlabel('минути'); plt.ylabel('°C'); plt.legend(); plt.title('Охлаждане на кафе')
plt.show()
print(f'След 40 мин: {Ts[-1]:.2f} °C (точно {exact[-1]:.2f})')`
      },
      quiz: [
        { q: 'Каква е формулата за една стъпка на Ойлер?', options: ['y + f(t, y)', 'y + h·f(t, y)', 'y · h', 'y + h²·f'], answer: 1, explain: 'Новата стойност = старата + стъпка × наклон.' },
        { q: 'Какъв ред на точност има методът на Ойлер?', options: ['Първи', 'Втори', 'Четвърти', 'Точен'], answer: 0, explain: 'Глобалната грешка е пропорционална на h.' },
        { q: "Точното решение на y' = y, y(0)=1 е…", options: ['t²', 'eᵗ', 'sin t', '1 + t'], answer: 1, explain: 'Функцията, равна на производната си, е експонентата.' }
      ],
      challenge: {
        task: `Напиши \`euler(f, y0, t0, t1, n)\`, която решава \`y' = f(t, y)\` от t0 до t1 с **n** стъпки и връща **крайната** стойност y(t1).

\`euler(lambda t, y: y, 1, 0, 1, 1000)\` ≈ 2.7169 (близо до e)`,
        starter: py`def euler(f, y0, t0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    return y

print(euler(lambda t, y: y, 1, 0, 1, 1000))`,
        solution: py`def euler(f, y0, t0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y = y + h * f(t, y)
        t = t + h
    return y

print(euler(lambda t, y: y, 1, 0, 1, 1000))`,
        hints: ['В цикъл n пъти: y = y + h * f(t, y), после t += h.'],
        tests: [
          { name: "y' = y", code: py`import math; r = euler(lambda t, y: y, 1, 0, 1, 1000); assert abs(r - math.e) < 0.002 and r < math.e, f'получих {r}'` },
          { name: "y' = 2t", code: py`r = euler(lambda t, y: 2*t, 0, 0, 2, 2000); assert abs(r - 4) < 0.01, f'очаквах ≈4, получих {r}'` },
          { name: 'една стъпка', code: py`assert euler(lambda t, y: 3, 1, 0, 1, 1) == 4` }
        ]
      }
    },
    {
      id: 'rk4',
      title: 'Рунге–Кута 4',
      emoji: '🏎️',
      xp: 100,
      source: 'Gingrich, §3.1.2 „Fourth-order Runge-Kutta method“',
      theory: `
**RK4** е „работният кон“ за обикновени диференциални уравнения. Вместо един наклон взима **четири** и ги усреднява с тегла:

\`\`\`
k1 = f(t,       y)
k2 = f(t + h/2, y + h/2 · k1)
k3 = f(t + h/2, y + h/2 · k2)
k4 = f(t + h,   y + h · k3)
y  ← y + h/6 · (k1 + 2·k2 + 2·k3 + k4)
\`\`\`

Методът е **четвърти ред**: половин стъпка → **16 пъти** по-малка грешка! Затова с 10 стъпки RK4 бие Ойлер с 10 000.

В практиката \`scipy.integrate.solve_ivp\` прави същото с **адаптивна стъпка** (Gingrich, §3.1.4–3.1.5).
`,
      example: {
        code: py`import math

def euler_step(f, t, y, h):
    return y + h * f(t, y)

def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h/2 * k1)
    k3 = f(t + h/2, y + h/2 * k2)
    k4 = f(t + h, y + h * k3)
    return y + h/6 * (k1 + 2*k2 + 2*k3 + k4)

f = lambda t, y: y
for n in [5, 10, 20]:
    h = 1 / n
    ye = yr = 1.0
    for i in range(n):
        ye = euler_step(f, i*h, ye, h)
        yr = rk4_step(f, i*h, yr, h)
    print(f'n={n:2}: грешка Ойлер={abs(ye-math.e):.2e}   RK4={abs(yr-math.e):.2e}')`
      },
      quiz: [
        { q: 'Колко оценки на наклона прави RK4 на стъпка?', options: ['1', '2', '4', '6'], answer: 2, explain: 'k1, k2, k3, k4.' },
        { q: 'Ако намалим h наполовина, грешката на RK4 намалява около…', options: ['2 пъти', '4 пъти', '16 пъти', 'не се променя'], answer: 2, explain: 'Четвърти ред: 2⁴ = 16.' },
        { q: 'С какви тегла се усредняват k1..k4?', options: ['1,1,1,1', '1,2,2,1', '1,3,3,1', '2,1,1,2'], answer: 1, explain: 'y + h/6·(k1 + 2k2 + 2k3 + k4).' }
      ],
      challenge: {
        task: `Напиши \`rk4_step(f, t, y, h)\` — **една** стъпка на RK4, и \`solve_rk4(f, y0, t0, t1, n)\` — n стъпки, връща крайното y.

С \`solve_rk4(lambda t, y: y, 1, 0, 1, 10)\` грешката спрямо e трябва да е под \`1e-5\`.`,
        starter: py`import math

def rk4_step(f, t, y, h):
    return y + h * f(t, y)   # това е Ойлер — направи го RK4!

def solve_rk4(f, y0, t0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y = rk4_step(f, t, y, h)
        t += h
    return y

print(abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e))`,
        solution: py`import math

def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h/2 * k1)
    k3 = f(t + h/2, y + h/2 * k2)
    k4 = f(t + h, y + h * k3)
    return y + h/6 * (k1 + 2*k2 + 2*k3 + k4)

def solve_rk4(f, y0, t0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y = rk4_step(f, t, y, h)
        t += h
    return y

print(abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e))`,
        hints: ['Копирай формулите за k1…k4 от теорията.', 'Внимание: k2 и k3 са в t + h/2.'],
        tests: [
          { name: "y' = y, 10 стъпки", code: py`err = abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e); assert err < 1e-5, f'грешка {err:.2e} — още е Ойлер?'` },
          { name: "y' = cos t", code: py`assert abs(solve_rk4(lambda t, y: math.cos(t), 0, 0, math.pi/2, 20) - 1) < 1e-6` },
          { name: 'полином е точен', code: py`assert abs(rk4_step(lambda t, y: 3*t*t, 0, 0, 1) - 1) < 1e-12, 'RK4 интегрира точно 3t² за една стъпка'` }
        ]
      }
    },
    {
      id: 'roots',
      title: 'Ловец на корени',
      emoji: '🎣',
      xp: 90,
      source: 'Gingrich, §2.2 „Solutions of Nonlinear Algebraic Equations“',
      theory: `
Често трябва да решим \`f(x) = 0\`, когато няма формула — напр. \`cos x = x\` или енергетични нива в квантова яма.

**Бисекция (разполовяване):**
1. Намери [a, b], където f(a) и f(b) имат **различни знаци** → между тях има корен.
2. Вземи средата m. Ако f(a) и f(m) са с различни знаци → коренът е в [a, m], иначе в [m, b].
3. Повтаряй, докато \`b - a < tol\`.

Бавен, но **сигурен**: всяка стъпка намалява интервала наполовина.

**Нютон–Рафсон:** \`x ← x - f(x) / f'(x)\` — много бърз близо до корена, но може да „избяга“ при лошо начално приближение или f'(x) ≈ 0 (Gingrich показва такъв патологичен случай).
`,
      example: {
        code: py`import math

def newton(f, df, x, steps=6):
    for i in range(steps):
        x = x - f(x) / df(x)
        print(f'стъпка {i+1}: x = {x:.12f}')
    return x

# √2 като корен на x² - 2
newton(lambda x: x*x - 2, lambda x: 2*x, 1.0)
print('math.sqrt(2) =', math.sqrt(2))`
      },
      quiz: [
        { q: 'Какво условие гарантира корен в [a, b] за непрекъсната f?', options: ['f(a) = f(b)', 'f(a)·f(b) < 0', 'f(a) > 0', "f'(a) = 0"], answer: 1, explain: 'Различни знаци → кривата пресича оста (теорема на Болцано).' },
        { q: 'С колко се намалява интервалът на всяка стъпка на бисекцията?', options: ['С 10%', 'Наполовина', '4 пъти', 'Не е известно'], answer: 1, explain: 'Затова след 20 стъпки интервалът е ~милион пъти по-малък.' },
        { q: 'Кога Нютон може да се провали?', options: ["Когато f'(x) ≈ 0", 'Никога', 'Само при полиноми', 'Когато f(x) > 0'], answer: 0, explain: 'Делим на производната — близо до 0 скокът е огромен.' }
      ],
      challenge: {
        task: `Напиши \`bisect(f, a, b, tol=1e-10)\`, която връща корен на f в [a, b] по метода на бисекцията.
- Ако \`f(a)\` и \`f(b)\` са с **еднакви** знаци → \`raise ValueError\`.

Тест: коренът на \`cos(x) - x\` в [0, 1] е ≈ **0.7390851332**.`,
        starter: py`import math

def bisect(f, a, b, tol=1e-10):
    while b - a > tol:
        m = (a + b) / 2
        # реши коя половина да запазиш
        break
    return (a + b) / 2

print(bisect(lambda x: math.cos(x) - x, 0, 1))`,
        solution: py`import math

def bisect(f, a, b, tol=1e-10):
    if f(a) * f(b) > 0:
        raise ValueError('f(a) и f(b) трябва да са с различни знаци')
    while b - a > tol:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2

print(bisect(lambda x: math.cos(x) - x, 0, 1))`,
        hints: ['Ако f(a) * f(m) <= 0, коренът е вляво: b = m; иначе a = m.', 'Провери знаците преди цикъла и хвърли ValueError.'],
        tests: [
          { name: 'cos x = x', code: py`r = bisect(lambda x: math.cos(x) - x, 0, 1); assert abs(r - 0.7390851332) < 1e-8, f'получих {r}'` },
          { name: '√2', code: py`assert abs(bisect(lambda x: x*x - 2, 0, 2) - math.sqrt(2)) < 1e-8` },
          { name: 'ValueError', code: py`try:
    bisect(lambda x: x*x + 1, -1, 1)
    assert False, 'трябваше да има ValueError'
except ValueError:
    pass` }
        ]
      }
    },
    {
      id: 'montecarlo',
      title: 'Казино Монте Карло',
      emoji: '🎲',
      xp: 100,
      source: 'Gingrich, гл. 5 „Monte Carlo methods“ (hit-and-miss, uniform sampling)',
      theory: `
**Монте Карло** = решаване на задачи със **случайни числа**.

**Оценка на π (hit-and-miss):** хвърляй случайни точки в квадрата [0,1]×[0,1]. Частта, паднала в четвърт-кръга \`x² + y² ≤ 1\`, е ≈ π/4.

**Монте Карло интеграл (равномерна извадка):**

\`\`\`
∫ₐᵇ f(x) dx ≈ (b - a) · средно(f(xᵢ)),   xᵢ случайни в [a, b]
\`\`\`

Грешката намалява като **1/√N** — бавно в 1D, но **не зависи от броя измерения**! Затова Монте Карло печели при интеграли в 10, 100 измерения (Gingrich, §5.3.6).

**Seed:** \`random.Random(42)\` прави „случайността“ **повторяема** — същото зърно дава същите числа. Задължително за тестове и научни резултати.
`,
      example: {
        code: py`import random
import matplotlib.pyplot as plt

rng = random.Random(1)
N = 3000
inside_x, inside_y, out_x, out_y = [], [], [], []
for _ in range(N):
    x, y = rng.random(), rng.random()
    if x*x + y*y <= 1:
        inside_x.append(x); inside_y.append(y)
    else:
        out_x.append(x); out_y.append(y)

pi_est = 4 * len(inside_x) / N
print('π ≈', pi_est)
plt.figure(figsize=(4, 4))
plt.scatter(inside_x, inside_y, s=2, c='tab:blue')
plt.scatter(out_x, out_y, s=2, c='tab:orange')
plt.title(f'π ≈ {pi_est}')
plt.show()`
      },
      quiz: [
        { q: 'Как намалява грешката на Монте Карло с броя точки N?', options: ['1/N', '1/√N', '1/N²', 'не намалява'], answer: 1, explain: '4 пъти повече точки → 2 пъти по-малка грешка.' },
        { q: 'Защо Монте Карло е полезен за многомерни интеграли?', options: ['По-точен е в 1D', 'Скоростта на сходимост не зависи от измеренията', 'Не ползва случайни числа', 'Работи само в 2D'], answer: 1, explain: 'Решетъчните методи експлодират с измеренията, МК — не.' },
        { q: 'За какво служи seed?', options: ['Ускорява кода', 'Прави резултата повторяем', 'Увеличава точността', 'Нищо'], answer: 1, explain: 'Същото зърно → същата поредица числа.' }
      ],
      challenge: {
        task: `Напиши \`mc_integrate(f, a, b, n, seed=0)\`, която оценява ∫ₐᵇ f(x) dx по метода Монте Карло с **n** случайни точки. Използвай \`rng = random.Random(seed)\` и \`rng.uniform(a, b)\`.

\`mc_integrate(lambda x: x*x, 0, 3, 200000)\` ≈ 9`,
        starter: py`import random

def mc_integrate(f, a, b, n, seed=0):
    rng = random.Random(seed)
    return 0

print(mc_integrate(lambda x: x*x, 0, 3, 200000))`,
        solution: py`import random

def mc_integrate(f, a, b, n, seed=0):
    rng = random.Random(seed)
    total = 0.0
    for _ in range(n):
        total += f(rng.uniform(a, b))
    return (b - a) * total / n

print(mc_integrate(lambda x: x*x, 0, 3, 200000))`,
        hints: ['Събери f(rng.uniform(a, b)) n пъти.', 'Резултат: (b - a) * сбор / n'],
        tests: [
          { name: '∫x² от 0 до 3 ≈ 9', code: py`r = mc_integrate(lambda x: x*x, 0, 3, 200000); assert abs(r - 9) < 0.1, f'получих {r}'` },
          { name: 'константа', code: py`assert abs(mc_integrate(lambda x: 2, 1, 4, 100) - 6) < 1e-9, 'интеграл от константа е точен'` },
          { name: 'повторяемост', code: py`assert mc_integrate(lambda x: x, 0, 1, 500, seed=7) == mc_integrate(lambda x: x, 0, 1, 500, seed=7), 'използвай random.Random(seed)'` }
        ]
      }
    },
    {
      id: 'orbit',
      title: 'БОС: Орбитален полет',
      emoji: '🪐',
      boss: true,
      xp: 160,
      source: 'Gingrich, §3.1.3 „Leap-frog and Verlet algorithms“; McIntyre, гл. 5 „Simulating Gravity Between Bodies“',
      theory: `
Гравитацията на тяло в началото на координатите дава ускорение:

\`\`\`
a = -GM · r / |r|³
\`\`\`

В „естествени единици“ GM = 1. Начална позиция (1, 0) и скорост (0, 1) дават **кръгова орбита** с радиус 1 и период 2π.

Ойлер тук се проваля — планетата бавно **отлита** (енергията расте). Затова физиците ползват **скоростния Верле (velocity Verlet)**, който пази енергията дълго:

\`\`\`
v ← v + ½·a(x)·dt
x ← x + v·dt
v ← v + ½·a(x)·dt     (с новото a!)
\`\`\`

Такива методи се наричат **симплектични** — те уважават геометрията на механиката. Същата идея (leap-frog) движи симулациите на n тела и молекулна динамика.
`,
      example: {
        code: py`import math
import matplotlib.pyplot as plt

def acc(x, y):
    r3 = (x*x + y*y) ** 1.5
    return -x / r3, -y / r3

def simulate(method, steps=2000, dt=0.05):
    x, y, vx, vy = 1.0, 0.0, 0.0, 1.0
    xs, ys = [x], [y]
    for _ in range(steps):
        if method == 'euler':
            ax, ay = acc(x, y)
            x, y = x + vx*dt, y + vy*dt
            vx, vy = vx + ax*dt, vy + ay*dt
        else:
            ax, ay = acc(x, y)
            vx += 0.5*ax*dt; vy += 0.5*ay*dt
            x += vx*dt; y += vy*dt
            ax, ay = acc(x, y)
            vx += 0.5*ax*dt; vy += 0.5*ay*dt
        xs.append(x); ys.append(y)
    return xs, ys

plt.figure(figsize=(5, 5))
for m in ['euler', 'verlet']:
    xs, ys = simulate(m)
    plt.plot(xs, ys, label=m, lw=1)
plt.plot(0, 0, 'o', c='gold', ms=12)
plt.axis('equal'); plt.legend(); plt.title('Ойлер срещу Верле')
plt.show()`
      },
      quiz: [
        { q: 'Какво се случва с орбитата при метода на Ойлер?', options: ['Остава идеална', 'Спирала навън — енергията расте', 'Пада в Слънцето веднага', 'Става квадрат'], answer: 1, explain: 'Ойлер не пази енергията и орбитата се разширява.' },
        { q: 'Как се нарича класът методи като Верле, които пазят енергията дълго?', options: ['Експлицитни', 'Симплектични', 'Стохастични', 'Спектрални'], answer: 1, explain: 'Симплектичните интегратори пазят фазовия обем.' },
        { q: 'Какъв е периодът на кръговата орбита с r=1, v=1, GM=1?', options: ['1', 'π', '2π', '4π'], answer: 2, explain: 'T = 2πr / v = 2π.' }
      ],
      challenge: {
        task: `Напиши \`verlet_orbit(steps, dt)\`, която симулира тяло с начало x=(1,0), v=(0,1), GM=1 по метода **velocity Verlet** и връща **списък с радиусите** \`|r|\` след всяка стъпка (дължина = steps).

За кръгова орбита всички радиуси трябва да останат близо до 1 — дори след хиляди стъпки!`,
        starter: py`import math

def acc(x, y):
    r3 = (x*x + y*y) ** 1.5
    return -x / r3, -y / r3

def verlet_orbit(steps, dt):
    x, y, vx, vy = 1.0, 0.0, 0.0, 1.0
    radii = []
    for _ in range(steps):
        # Ойлер (лош!) — замени с velocity Verlet
        ax, ay = acc(x, y)
        x, y = x + vx*dt, y + vy*dt
        vx, vy = vx + ax*dt, vy + ay*dt
        radii.append(math.hypot(x, y))
    return radii

r = verlet_orbit(5000, 0.01)
print(min(r), max(r))`,
        solution: py`import math

def acc(x, y):
    r3 = (x*x + y*y) ** 1.5
    return -x / r3, -y / r3

def verlet_orbit(steps, dt):
    x, y, vx, vy = 1.0, 0.0, 0.0, 1.0
    radii = []
    ax, ay = acc(x, y)
    for _ in range(steps):
        vx += 0.5 * ax * dt; vy += 0.5 * ay * dt
        x += vx * dt; y += vy * dt
        ax, ay = acc(x, y)
        vx += 0.5 * ax * dt; vy += 0.5 * ay * dt
        radii.append(math.hypot(x, y))
    return radii

r = verlet_orbit(5000, 0.01)
print(min(r), max(r))`,
        hints: ['Половин удар на скоростта → пълна стъпка на позицията → ново ускорение → втори половин удар.', 'math.hypot(x, y) дава |r|.'],
        tests: [
          { name: 'дължина', code: py`assert len(verlet_orbit(100, 0.01)) == 100` },
          { name: 'стабилна орбита', code: py`r = verlet_orbit(5000, 0.01); assert max(abs(v - 1) for v in r) < 1e-4, f'радиусът се отклонява до {max(abs(v-1) for v in r):.2e}'` },
          { name: 'голяма стъпка', code: py`r = verlet_orbit(2000, 0.05); assert max(r) < 1.01, 'с Верле орбитата не бива да избяга'` }
        ]
      }
    }
  ]
}
