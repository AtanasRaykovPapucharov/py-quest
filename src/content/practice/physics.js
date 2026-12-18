// Practice tasks (★★ / ★★★) for the Physics Lab, keyed by lesson id.
// Inspired by Gingrich "Computational Physics Using Python" and McIntyre "Learn Calculus with Python".
import { L, py, md } from '../i18n.js'

export default {
  kinematics: [
    {
      stars: 2,
      title: L('Време за падане', 'Time to fall'),
      task: L(md`Тяло пада свободно от височина h (без въздух, g = 9.81). Напиши \`fall_time(h)\` → времето до земята и \`impact_speed(h)\` → скоростта при удара. (\`h = g·t²/2\`, \`v = g·t\`.)`, md`A body falls freely from height h (no air, g = 9.81). Write \`fall_time(h)\` → the time to reach the ground and \`impact_speed(h)\` → the speed on impact. (\`h = g·t²/2\`, \`v = g·t\`.)`),
      hint: L('t = sqrt(2h/g); v = sqrt(2gh).', 't = sqrt(2h/g); v = sqrt(2gh).'),
      starter: py`import math
G = 9.81

def fall_time(h):
    return 0.0

def impact_speed(h):
    return 0.0

print(fall_time(20), impact_speed(20))`,
      solution: py`import math
G = 9.81

def fall_time(h):
    return math.sqrt(2 * h / G)

def impact_speed(h):
    return G * fall_time(h)

print(fall_time(20), impact_speed(20))`,
      tests: [
        { name: 'h = 20', code: py`assert abs(fall_time(20) - 2.0193) < 1e-4 and abs(impact_speed(20) - 19.8091) < 1e-4` },
        { name: 'h = 0', code: py`assert fall_time(0) == 0 and impact_speed(0) == 0` }
      ]
    },
    {
      stars: 3,
      title: L('Най-добрият ъгъл', 'The best angle'),
      task: L(md`Снаряд се изстрелва със скорост v **от височина h** над земята. Напиши \`range_from_height(v, deg, h)\` → хоризонталното разстояние до падането (реши квадратното уравнение за t), и \`best_angle(v, h)\` → ъгълът (цял брой градуси 1–89) с най-голям обхват.

От земята (h = 0) най-добрият е 45°; от височина — **по-малко**!`, md`A projectile is launched at speed v **from height h** above the ground. Write \`range_from_height(v, deg, h)\` → the horizontal distance at landing (solve the quadratic for t), and \`best_angle(v, h)\` → the angle (whole degrees 1–89) with the longest range.

From the ground (h = 0) the best is 45°; from a height — **less**!`),
      hint: L('y(t) = h + vy·t − g·t²/2 = 0 → t = (vy + sqrt(vy² + 2gh)) / g; x = vx·t.', 'y(t) = h + vy·t − g·t²/2 = 0 → t = (vy + sqrt(vy² + 2gh)) / g; x = vx·t.'),
      starter: py`import math
G = 9.81

def range_from_height(v, deg, h):
    return 0.0

def best_angle(v, h):
    return 45

print(range_from_height(20, 45, 0), best_angle(20, 30))`,
      solution: py`import math
G = 9.81

def range_from_height(v, deg, h):
    a = math.radians(deg)
    vx, vy = v * math.cos(a), v * math.sin(a)
    t = (vy + math.sqrt(vy * vy + 2 * G * h)) / G
    return vx * t

def best_angle(v, h):
    return max(range(1, 90), key=lambda d: range_from_height(v, d, h))

print(range_from_height(20, 45, 0), best_angle(20, 30))`,
      tests: [
        { name: 'h = 0', code: py`assert abs(range_from_height(20, 45, 0) - 400 / 9.81) < 1e-9 and best_angle(20, 0) == 45` },
        { name: L('от височина', 'from a height'), code: py`assert best_angle(20, 30) == 32 and range_from_height(10, 30, 50) > range_from_height(10, 30, 0)` }
      ]
    }
  ],
  euler: [
    {
      stars: 2,
      title: L('Изстиващо кафе', 'Cooling coffee'),
      task: L(md`Законът на Нютон за охлаждането: \`dT/dt = −k·(T − T_env)\`. Напиши \`cool(T0, T_env, k, dt, t_end)\` с метода на Ойлер → температурата в t_end.

Кафе 90 °C в стая 20 °C, k = 0.1/мин: след 10 мин ≈ 45.8 °C (точно: 20 + 70·e⁻¹ ≈ 45.75).`, md`Newton’s law of cooling: \`dT/dt = −k·(T − T_env)\`. Write \`cool(T0, T_env, k, dt, t_end)\` with Euler’s method → the temperature at t_end.

Coffee at 90 °C in a 20 °C room, k = 0.1/min: after 10 min ≈ 45.8 °C (exact: 20 + 70·e⁻¹ ≈ 45.75).`),
      hint: L('steps = round(t_end / dt); T += dt * (−k * (T − T_env)).', 'steps = round(t_end / dt); T += dt * (−k * (T − T_env)).'),
      starter: py`def cool(T0, T_env, k, dt, t_end):
    return T0

print(cool(90, 20, 0.1, 0.01, 10))`,
      solution: py`def cool(T0, T_env, k, dt, t_end):
    T = T0
    for _ in range(round(t_end / dt)):
        T += dt * (-k * (T - T_env))
    return T

print(cool(90, 20, 0.1, 0.01, 10))`,
      tests: [
        { name: L('близо до точното', 'close to exact'), code: py`import math; assert abs(cool(90, 20, 0.1, 0.001, 10) - (20 + 70 * math.exp(-1))) < 0.01` },
        { name: L('една стъпка', 'one step'), code: py`assert abs(cool(90, 20, 0.1, 1, 1) - 83) < 1e-12` }
      ]
    },
    {
      stars: 3,
      title: L('Зайци и лисици', 'Rabbits and foxes'),
      task: L(md`Моделът на Лотка–Волтера:
~~~
dR/dt = a·R − b·R·F        dF/dt = −c·F + d·R·F
~~~
Напиши \`lotka_volterra(R0, F0, a, b, c, d, dt, steps)\` с Ойлер → списък от двойки \`(R, F)\` с дължина steps + 1 (включително началото). Обновявай **двете** с **старите** стойности.`, md`The Lotka–Volterra model:
~~~
dR/dt = a·R − b·R·F        dF/dt = −c·F + d·R·F
~~~
Write \`lotka_volterra(R0, F0, a, b, c, d, dt, steps)\` with Euler → a list of \`(R, F)\` pairs of length steps + 1 (including the start). Update **both** using the **old** values.`),
      hint: L('R, F = R + dt*(a*R − b*R*F), F + dt*(−c*F + d*R*F) — едновременно присвояване.', 'R, F = R + dt*(a*R − b*R*F), F + dt*(−c*F + d*R*F) — simultaneous assignment.'),
      starter: py`def lotka_volterra(R0, F0, a, b, c, d, dt, steps):
    return [(R0, F0)]

hist = lotka_volterra(40, 9, 0.1, 0.02, 0.3, 0.01, 0.01, 5000)
print(hist[-1])`,
      solution: py`def lotka_volterra(R0, F0, a, b, c, d, dt, steps):
    R, F = R0, F0
    out = [(R, F)]
    for _ in range(steps):
        R, F = R + dt * (a * R - b * R * F), F + dt * (-c * F + d * R * F)
        out.append((R, F))
    return out

hist = lotka_volterra(40, 9, 0.1, 0.02, 0.3, 0.01, 0.01, 5000)
print(hist[-1])`,
      tests: [
        { name: L('дължина', 'length'), code: py`assert len(lotka_volterra(40, 9, 0.1, 0.02, 0.3, 0.01, 0.01, 100)) == 101` },
        { name: L('една стъпка', 'one step'), code: py`h = lotka_volterra(40, 9, 0.1, 0.02, 0.3, 0.01, 0.1, 1); assert abs(h[1][0] - (40 + 0.1 * (4 - 7.2))) < 1e-12 and abs(h[1][1] - (9 + 0.1 * (-2.7 + 3.6))) < 1e-12` },
        { name: L('цикли', 'cycles'), code: py`h = lotka_volterra(40, 9, 0.1, 0.02, 0.3, 0.01, 0.005, 20000); Rs = [r for r, _ in h]; assert max(Rs) > 45 and min(Rs) < 20 and min(f for _, f in h) > 0` }
      ]
    }
  ],
  rk4: [
    {
      stars: 2,
      title: L('Една стъпка RK4', 'A single RK4 step'),
      task: L(md`Напиши \`rk4_step(f, t, y, h)\` за **скаларно** уравнение \`y' = f(t, y)\` по формулите k₁…k₄. За \`y' = y\`, y(0) = 1, една стъпка с h = 0.1 дава ≈ e^0.1 с грешка < 1e-7.`, md`Write \`rk4_step(f, t, y, h)\` for a **scalar** equation \`y' = f(t, y)\` using the k₁…k₄ formulas. For \`y' = y\`, y(0) = 1, one step with h = 0.1 gives ≈ e^0.1 with an error < 1e-7.`),
      hint: L('k1 = f(t, y); k2 = f(t + h/2, y + h*k1/2); k3 = f(t + h/2, y + h*k2/2); k4 = f(t + h, y + h*k3).', 'k1 = f(t, y); k2 = f(t + h/2, y + h*k1/2); k3 = f(t + h/2, y + h*k2/2); k4 = f(t + h, y + h*k3).'),
      starter: py`def rk4_step(f, t, y, h):
    return y

import math
print(rk4_step(lambda t, y: y, 0, 1, 0.1), math.exp(0.1))`,
      solution: py`def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h / 2, y + h * k1 / 2)
    k3 = f(t + h / 2, y + h * k2 / 2)
    k4 = f(t + h, y + h * k3)
    return y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6

import math
print(rk4_step(lambda t, y: y, 0, 1, 0.1), math.exp(0.1))`,
      tests: [
        { name: "y' = y", code: py`import math; assert abs(rk4_step(lambda t, y: y, 0, 1, 0.1) - math.exp(0.1)) < 1e-7` },
        { name: "y' = t²", code: py`assert abs(rk4_step(lambda t, y: t * t, 0, 0, 1) - 1 / 3) < 1e-12` }
      ]
    },
    {
      stars: 3,
      title: L('Махало с RK4', 'A pendulum with RK4'),
      task: L(md`Махало без приближение за малки ъгли: \`θ'' = −(g/L)·sin θ\`. Напиши \`period(theta0_deg, L=1.0, dt=0.001)\` — пусни от покой при θ₀ и измери **периода** като четири пъти времето до първото преминаване през θ = 0 (RK4 за системата \`(θ, ω)\`).

За малки ъгли ≈ \`2π·√(L/g)\` ≈ 2.006 s; при 90° е ~18% по-дълъг.`, md`A pendulum without the small-angle approximation: \`θ'' = −(g/L)·sin θ\`. Write \`period(theta0_deg, L=1.0, dt=0.001)\` — release from rest at θ₀ and measure the **period** as four times the time to the first crossing of θ = 0 (RK4 on the system \`(θ, ω)\`).

For small angles it is ≈ \`2π·√(L/g)\` ≈ 2.006 s; at 90° it is ~18% longer.`),
      hint: L('Четвърт период = времето до θ = 0. Интерполирай линейно между последните две стъпки за точност.', 'A quarter period = the time to θ = 0. Interpolate linearly between the last two steps for accuracy.'),
      starter: py`import math
G = 9.81

def period(theta0_deg, L=1.0, dt=0.001):
    return 0.0

print(period(5), period(90))`,
      solution: py`import math
G = 9.81

def period(theta0_deg, L=1.0, dt=0.001):
    def f(s):
        th, om = s
        return (om, -G / L * math.sin(th))
    s, t = (math.radians(theta0_deg), 0.0), 0.0
    while True:
        k1 = f(s)
        k2 = f((s[0] + dt / 2 * k1[0], s[1] + dt / 2 * k1[1]))
        k3 = f((s[0] + dt / 2 * k2[0], s[1] + dt / 2 * k2[1]))
        k4 = f((s[0] + dt * k3[0], s[1] + dt * k3[1]))
        new = (s[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
               s[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]))
        if new[0] <= 0:
            frac = s[0] / (s[0] - new[0])
            return 4 * (t + frac * dt)
        s, t = new, t + dt

print(period(5), period(90))`,
      tests: [
        { name: L('малък ъгъл', 'small angle'), code: py`assert abs(period(2) - 2 * math.pi * math.sqrt(1 / 9.81)) < 2e-3` },
        { name: '90°', code: py`assert abs(period(90) / (2 * math.pi * math.sqrt(1 / 9.81)) - 1.18034) < 2e-3` }
      ]
    }
  ],
  roots: [
    {
      stars: 2,
      title: L('Кубичен корен с бисекция', 'Cube root by bisection'),
      task: L(md`Напиши \`cbrt(a, tol=1e-12)\` — кубичният корен на a (и отрицателно!) с **бисекция** върху \`x³ − a\`. Без \`**(1/3)\`.`, md`Write \`cbrt(a, tol=1e-12)\` — the cube root of a (negatives too!) using **bisection** on \`x³ − a\`. Without \`**(1/3)\`.`),
      hint: L('Интервал [−max(1, |a|), max(1, |a|)] винаги съдържа корена.', 'The interval [−max(1, |a|), max(1, |a|)] always contains the root.'),
      starter: py`def cbrt(a, tol=1e-12):
    return 0.0

print(cbrt(27), cbrt(-8), cbrt(2))`,
      solution: py`def cbrt(a, tol=1e-12):
    lo, hi = -max(1.0, abs(a)), max(1.0, abs(a))
    while hi - lo > tol:
        mid = (lo + hi) / 2
        if mid * mid * mid < a:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2

print(cbrt(27), cbrt(-8), cbrt(2))`,
      tests: [
        { name: L('цели', 'integers'), code: py`assert abs(cbrt(27) - 3) < 1e-9 and abs(cbrt(-8) + 2) < 1e-9 and abs(cbrt(0)) < 1e-9` },
        { name: L('дроби', 'fractions'), code: py`assert abs(cbrt(2) ** 3 - 2) < 1e-9 and abs(cbrt(0.001) - 0.1) < 1e-9` }
      ]
    },
    {
      stars: 3,
      title: L('Всички корени в интервал', 'All roots in an interval'),
      task: L(md`Напиши \`all_roots(f, a, b, n=1000)\`: раздели [a, b] на n части, намери всяка част, където f сменя знака, и уточни корена с **метода на секущите** или бисекция. Върни сортиран списък, закръглен до 9 знака.

Корените на \`sin\` в [1, 10] са π, 2π, 3π.`, md`Write \`all_roots(f, a, b, n=1000)\`: split [a, b] into n parts, find every part where f changes sign, and refine the root with the **secant method** or bisection. Return a sorted list rounded to 9 places.

The roots of \`sin\` in [1, 10] are π, 2π, 3π.`),
      hint: L('Ако f(x_i)·f(x_{i+1}) < 0 → има корен вътре; бисекцията е безопасна.', 'If f(x_i)·f(x_{i+1}) < 0 → there’s a root inside; bisection is safe.'),
      starter: py`import math

def all_roots(f, a, b, n=1000):
    return []

print(all_roots(math.sin, 1, 10))`,
      solution: py`import math

def bisect(f, lo, hi, tol=1e-13):
    flo = f(lo)
    while hi - lo > tol:
        mid = (lo + hi) / 2
        fm = f(mid)
        if (fm < 0) == (flo < 0):
            lo, flo = mid, fm
        else:
            hi = mid
    return (lo + hi) / 2

def all_roots(f, a, b, n=1000):
    h = (b - a) / n
    roots = []
    for i in range(n):
        x0, x1 = a + i * h, a + (i + 1) * h
        if f(x0) == 0:
            roots.append(x0)
        elif f(x0) * f(x1) < 0:
            roots.append(bisect(f, x0, x1))
    return sorted(round(r, 9) for r in roots)

print(all_roots(math.sin, 1, 10))`,
      tests: [
        { name: 'sin', code: py`assert all_roots(math.sin, 1, 10) == [round(k * math.pi, 9) for k in (1, 2, 3)]` },
        { name: L('полином', 'polynomial'), code: py`assert all_roots(lambda x: (x - 1) * (x + 2) * (x - 3.5), -5, 5) == [-2.0, 1.0, 3.5]` }
      ]
    }
  ],
  montecarlo: [
    {
      stars: 2,
      title: L('Интеграл с Монте Карло', 'Monte Carlo integral'),
      task: L(md`Напиши \`mc_integral(f, a, b, n, seed=0)\` ≈ \`(b − a) · средно(f(xᵢ))\` за случайни xᵢ ∈ [a, b] (\`random.Random(seed).uniform\`).

\`∫₀^π sin x dx = 2\`.`, md`Write \`mc_integral(f, a, b, n, seed=0)\` ≈ \`(b − a) · mean(f(xᵢ))\` for random xᵢ ∈ [a, b] (\`random.Random(seed).uniform\`).

\`∫₀^π sin x dx = 2\`.`),
      hint: L('rng = random.Random(seed); sum(f(rng.uniform(a, b)) for _ in range(n)).', 'rng = random.Random(seed); sum(f(rng.uniform(a, b)) for _ in range(n)).'),
      starter: py`import random, math

def mc_integral(f, a, b, n, seed=0):
    return 0.0

print(mc_integral(math.sin, 0, math.pi, 100_000))`,
      solution: py`import random, math

def mc_integral(f, a, b, n, seed=0):
    rng = random.Random(seed)
    return (b - a) * sum(f(rng.uniform(a, b)) for _ in range(n)) / n

print(mc_integral(math.sin, 0, math.pi, 100_000))`,
      tests: [
        { name: 'sin', code: py`import math; assert abs(mc_integral(math.sin, 0, math.pi, 100_000, seed=1) - 2) < 0.02` },
        { name: L('константа', 'constant'), code: py`assert abs(mc_integral(lambda x: 3, 2, 5, 10) - 9) < 1e-12` }
      ]
    },
    {
      stars: 3,
      title: L('Случайно лутане', 'Random walk'),
      task: L(md`Частица прави n стъпки ±1 по права (Gingrich, §5). Напиши \`rms_distance(n, walkers, seed=0)\` — средноквадратичното разстояние от началото \`√(средно(x²))\` за много частици. Теорията казва: \`√n\`. После \`return_prob(n, walkers, seed=0)\` — делът частици, които са **поне веднъж** в 0 след старта.`, md`A particle takes n steps of ±1 along a line (Gingrich, §5). Write \`rms_distance(n, walkers, seed=0)\` — the root-mean-square distance from the origin \`√(mean(x²))\` over many particles. Theory says: \`√n\`. Then \`return_prob(n, walkers, seed=0)\` — the fraction of particles that are back at 0 **at least once** after the start.`),
      hint: L('rng.choice((-1, 1)); за return_prob следи дали x == 0 в някоя стъпка.', 'rng.choice((-1, 1)); for return_prob track whether x == 0 at any step.'),
      starter: py`import random, math

def rms_distance(n, walkers, seed=0):
    return 0.0

def return_prob(n, walkers, seed=0):
    return 0.0

print(rms_distance(100, 2000), math.sqrt(100), return_prob(100, 2000))`,
      solution: py`import random, math

def rms_distance(n, walkers, seed=0):
    rng = random.Random(seed)
    total = 0
    for _ in range(walkers):
        x = sum(rng.choice((-1, 1)) for _ in range(n))
        total += x * x
    return math.sqrt(total / walkers)

def return_prob(n, walkers, seed=0):
    rng = random.Random(seed)
    back = 0
    for _ in range(walkers):
        x = 0
        for _ in range(n):
            x += rng.choice((-1, 1))
            if x == 0:
                back += 1
                break
    return back / walkers

print(rms_distance(100, 2000), math.sqrt(100), return_prob(100, 2000))`,
      tests: [
        { name: '√n', code: py`assert abs(rms_distance(100, 3000, seed=2) - 10) < 0.6` },
        { name: L('връщане', 'return'), code: py`p = return_prob(100, 3000, seed=3); assert 0.88 < p < 0.95, p` }
      ]
    }
  ],
  chaos: [
    {
      stars: 2,
      title: L('Периодът на цикъла', 'The cycle’s period'),
      task: L(md`Напиши \`cycle_length(r, x0=0.2, warmup=2000, max_p=64)\`: пусни логистичното изображение warmup стъпки (за да се успокои), после намери **най-малкия** период p ≤ max_p, за който \`|x_{n+p} − x_n| < 1e-6\`. Ако няма — върни \`0\` (хаос).

r = 2.8 → 1, r = 3.2 → 2, r = 3.5 → 4.`, md`Write \`cycle_length(r, x0=0.2, warmup=2000, max_p=64)\`: run the logistic map for warmup steps (so it settles), then find the **smallest** period p ≤ max_p with \`|x_{n+p} − x_n| < 1e-6\`. If none — return \`0\` (chaos).

r = 2.8 → 1, r = 3.2 → 2, r = 3.5 → 4.`),
      hint: L('След загряването запиши следващите max_p + 1 стойности и сравнявай xs[p] с xs[0].', 'After the warm-up record the next max_p + 1 values and compare xs[p] with xs[0].'),
      starter: py`def cycle_length(r, x0=0.2, warmup=2000, max_p=64):
    return 0

print([cycle_length(r) for r in (2.8, 3.2, 3.5, 3.9)])`,
      solution: py`def cycle_length(r, x0=0.2, warmup=2000, max_p=64):
    x = x0
    for _ in range(warmup):
        x = r * x * (1 - x)
    xs = [x]
    for _ in range(max_p):
        x = r * x * (1 - x)
        xs.append(x)
    for p in range(1, max_p + 1):
        if abs(xs[p] - xs[0]) < 1e-6:
            return p
    return 0

print([cycle_length(r) for r in (2.8, 3.2, 3.5, 3.9)])`,
      tests: [
        { name: L('периоди', 'periods'), code: py`assert [cycle_length(r) for r in (2.8, 3.2, 3.5, 3.56)] == [1, 2, 4, 8]` },
        { name: L('хаос', 'chaos'), code: py`assert cycle_length(3.9) == 0` }
      ]
    },
    {
      stars: 3,
      title: L('Експонента на Ляпунов', 'Lyapunov exponent'),
      task: L(md`Експонентата на Ляпунов λ мери колко бързо растат малките разлики: λ > 0 → хаос, λ < 0 → стабилност. За логистичното изображение:
~~~
λ ≈ (1/N) · Σ ln |r · (1 − 2xₙ)|
~~~
Напиши \`lyapunov(r, x0=0.2, warmup=1000, n=20000)\`. При r = 4 точната стойност е ln 2 ≈ 0.693.`, md`The Lyapunov exponent λ measures how fast small differences grow: λ > 0 → chaos, λ < 0 → stability. For the logistic map:
~~~
λ ≈ (1/N) · Σ ln |r · (1 − 2xₙ)|
~~~
Write \`lyapunov(r, x0=0.2, warmup=1000, n=20000)\`. At r = 4 the exact value is ln 2 ≈ 0.693.`),
      hint: L('|r(1 − 2x)| е модулът на производната на f(x) = r·x(1 − x).', '|r(1 − 2x)| is the absolute derivative of f(x) = r·x(1 − x).'),
      starter: py`import math

def lyapunov(r, x0=0.2, warmup=1000, n=20000):
    return 0.0

print(lyapunov(2.8), lyapunov(3.9), lyapunov(4.0))`,
      solution: py`import math

def lyapunov(r, x0=0.2, warmup=1000, n=20000):
    x = x0
    for _ in range(warmup):
        x = r * x * (1 - x)
    total = 0.0
    for _ in range(n):
        total += math.log(abs(r * (1 - 2 * x)))
        x = r * x * (1 - x)
    return total / n

print(lyapunov(2.8), lyapunov(3.9), lyapunov(4.0))`,
      tests: [
        { name: L('стабилно', 'stable'), code: py`assert lyapunov(2.8) < 0 and lyapunov(3.2) < 0` },
        { name: L('хаос', 'chaos'), code: py`assert lyapunov(3.9) > 0.3` },
        { name: 'r = 4 → ln 2', code: py`import math; assert abs(lyapunov(4.0) - math.log(2)) < 0.03` }
      ]
    }
  ],
  fourier: [
    {
      stars: 2,
      title: L('Синтез на сигнал', 'Synthesising a signal'),
      task: L(md`Обратната посока: от спектър към сигнал. Напиши \`synth(components, fs, duration)\`, където \`components\` е списък от \`(честота, амплитуда)\`, а резултатът — списък с \`fs·duration\` проби \`Σ A·sin(2π·f·n/fs)\`.`, md`The reverse direction: from a spectrum to a signal. Write \`synth(components, fs, duration)\`, where \`components\` is a list of \`(frequency, amplitude)\` and the result is a list of \`fs·duration\` samples \`Σ A·sin(2π·f·n/fs)\`.`),
      hint: L('N = int(fs * duration); за всяко n сумирай по компонентите.', 'N = int(fs * duration); for each n sum over the components.'),
      starter: py`import math

def synth(components, fs, duration):
    return []

s = synth([(5, 1.0), (12, 0.5)], 64, 1)
print(len(s), [round(v, 3) for v in s[:5]])`,
      solution: py`import math

def synth(components, fs, duration):
    N = int(fs * duration)
    return [sum(A * math.sin(2 * math.pi * f * n / fs) for f, A in components) for n in range(N)]

s = synth([(5, 1.0), (12, 0.5)], 64, 1)
print(len(s), [round(v, 3) for v in s[:5]])`,
      tests: [
        { name: L('дължина', 'length'), code: py`assert len(synth([(5, 1)], 64, 1)) == 64 and len(synth([(5, 1)], 100, 0.5)) == 50` },
        { name: L('стойности', 'values'), code: py`s = synth([(1, 2.0)], 4, 1); assert all(abs(a - b) < 1e-12 for a, b in zip(s, [0, 2, 0, -2]))` }
      ]
    },
    {
      stars: 3,
      title: L('Филтър с FFT', 'A filter with FFT'),
      task: L(md`Напиши \`lowpass(signal, fs, cutoff)\` с NumPy: направи \`np.fft.rfft\`, **нулирай** всички честоти над cutoff (\`np.fft.rfftfreq\`) и върни \`np.fft.irfft(..., n=len(signal))\`. Така махаш високочестотния шум.`, md`Write \`lowpass(signal, fs, cutoff)\` with NumPy: take \`np.fft.rfft\`, **zero** every frequency above cutoff (\`np.fft.rfftfreq\`) and return \`np.fft.irfft(..., n=len(signal))\`. This removes high-frequency noise.`),
      hint: L('spec[freqs > cutoff] = 0', 'spec[freqs > cutoff] = 0'),
      starter: py`import numpy as np

def lowpass(signal, fs, cutoff):
    return np.asarray(signal)

fs = 500
t = np.arange(fs) / fs
clean = np.sin(2 * np.pi * 3 * t)
noisy = clean + 0.4 * np.sin(2 * np.pi * 80 * t)
print(np.abs(lowpass(noisy, fs, 20) - clean).max())`,
      solution: py`import numpy as np

def lowpass(signal, fs, cutoff):
    signal = np.asarray(signal, dtype=float)
    spec = np.fft.rfft(signal)
    freqs = np.fft.rfftfreq(len(signal), 1 / fs)
    spec[freqs > cutoff] = 0
    return np.fft.irfft(spec, n=len(signal))

fs = 500
t = np.arange(fs) / fs
clean = np.sin(2 * np.pi * 3 * t)
noisy = clean + 0.4 * np.sin(2 * np.pi * 80 * t)
print(np.abs(lowpass(noisy, fs, 20) - clean).max())`,
      tests: [
        { name: L('маха шума', 'removes noise'), code: py`fs = 500; t = np.arange(fs) / fs; c = np.sin(2 * np.pi * 3 * t); n = c + 0.4 * np.sin(2 * np.pi * 80 * t); assert np.abs(lowpass(n, fs, 20) - c).max() < 1e-9` },
        { name: L('пази дължината', 'keeps length'), code: py`assert len(lowpass(np.ones(101), 100, 10)) == 101` }
      ]
    }
  ],
  orbit: [
    {
      stars: 2,
      title: L('Втора космическа скорост', 'Escape velocity'),
      task: L(md`Напиши \`orbital_speed(M, r)\` = \`√(GM/r)\` (кръгова орбита) и \`escape_speed(M, r)\` = \`√(2GM/r)\`. G = 6.674e-11. За Земята (M = 5.972e24 kg, r = 6.371e6 m) втората космическа е ≈ 11.2 km/s.`, md`Write \`orbital_speed(M, r)\` = \`√(GM/r)\` (circular orbit) and \`escape_speed(M, r)\` = \`√(2GM/r)\`. G = 6.674e-11. For Earth (M = 5.972e24 kg, r = 6.371e6 m) escape velocity is ≈ 11.2 km/s.`),
      hint: L('math.sqrt(G * M / r)', 'math.sqrt(G * M / r)'),
      starter: py`import math
G = 6.674e-11

def orbital_speed(M, r):
    return 0.0

def escape_speed(M, r):
    return 0.0

print(escape_speed(5.972e24, 6.371e6))`,
      solution: py`import math
G = 6.674e-11

def orbital_speed(M, r):
    return math.sqrt(G * M / r)

def escape_speed(M, r):
    return math.sqrt(2 * G * M / r)

print(escape_speed(5.972e24, 6.371e6))`,
      tests: [
        { name: L('Земя', 'Earth'), code: py`assert abs(escape_speed(5.972e24, 6.371e6) - 11186) < 5 and abs(orbital_speed(5.972e24, 6.371e6) - 7910) < 5` },
        { name: '√2', code: py`assert abs(escape_speed(1e20, 1e5) / orbital_speed(1e20, 1e5) - math.sqrt(2)) < 1e-12` }
      ]
    },
    {
      stars: 3,
      title: L('Третият закон на Кеплер', 'Kepler’s third law'),
      task: L(md`Симулирай кръгова орбита в единици, където \`GM = 4π²\` (AU, години), със **скоростния Verlet** (leapfrog), и измери периода на орбита с радиус r (от старт по +x до първото преминаване на y от − към +). Напиши \`orbit_period(r, dt=1e-4)\`. Кеплер: \`T² = r³\` → \`T = r^1.5\`.`, md`Simulate a circular orbit in units where \`GM = 4π²\` (AU, years) using **velocity Verlet** (leapfrog), and measure the period of an orbit of radius r (from a start on +x until y first goes from − to +). Write \`orbit_period(r, dt=1e-4)\`. Kepler: \`T² = r³\` → \`T = r^1.5\`.`),
      hint: L('Старт: x = r, y = 0, vx = 0, vy = √(GM/r). a = −GM·(x, y)/r³. Verlet: v += a·dt/2; x += v·dt; нов a; v += a·dt/2.', 'Start: x = r, y = 0, vx = 0, vy = √(GM/r). a = −GM·(x, y)/r³. Verlet: v += a·dt/2; x += v·dt; new a; v += a·dt/2.'),
      starter: py`import math
GM = 4 * math.pi ** 2

def orbit_period(r, dt=1e-4):
    return 0.0

print(orbit_period(1.0), orbit_period(1.524))`,
      solution: py`import math
GM = 4 * math.pi ** 2

def orbit_period(r, dt=1e-4):
    def acc(x, y):
        d3 = (x * x + y * y) ** 1.5
        return -GM * x / d3, -GM * y / d3
    x, y, vx, vy, t = r, 0.0, 0.0, math.sqrt(GM / r), 0.0
    ax, ay = acc(x, y)
    went_negative = False
    while True:
        vx += ax * dt / 2; vy += ay * dt / 2
        px, py_ = x, y
        x += vx * dt; y += vy * dt
        ax, ay = acc(x, y)
        vx += ax * dt / 2; vy += ay * dt / 2
        t += dt
        if y < 0:
            went_negative = True
        if went_negative and py_ < 0 <= y:
            return t - dt * y / (y - py_)

print(orbit_period(1.0), orbit_period(1.524))`,
      tests: [
        { name: L('Земя', 'Earth'), code: py`assert abs(orbit_period(1.0) - 1.0) < 1e-3` },
        { name: L('Марс', 'Mars'), code: py`assert abs(orbit_period(1.524) - 1.524 ** 1.5) < 2e-3` }
      ]
    }
  ]
}
