// World 3 — Computational physics / Изчислителна физика
// Sources: D. Gingrich "Computational Physics Using Python" (2026);
// N. McIntyre "Learn Calculus with Python" (ch. 5 — Euler, gravity, n bodies); free: Wikipedia, SciPy docs
import { L, py, md } from './i18n.js'

export default {
  id: 'physics',
  title: L('Лабораторията', 'The Laboratory'),
  subtitle: L('Движение, диференциални уравнения, Монте Карло, хаос, Фурие, орбити', 'Motion, differential equations, Monte Carlo, chaos, Fourier, orbits'),
  icon: 'science',
  emoji: '⚛️',
  color: '#b388ff',
  unlockStars: 12,
  books: ['D. Gingrich — Computational Physics Using Python (2026)', 'N. McIntyre — Learn Calculus with Python (2027)', 'SciPy documentation — scipy.integrate'],
  levels: [
    // ───────────────────────────────────────────── 1
    {
      id: 'kinematics',
      title: L('Свободно падане и снаряди', 'Free fall and projectiles'),
      emoji: '🎯',
      xp: 70,
      source: L('McIntyre, гл. 5 „Differential Equations and Vectors“ (Simulating Surface Gravity)', 'McIntyre, ch. 5 “Differential Equations and Vectors” (Simulating Surface Gravity)'),
      theory: L(md`
**Кинематиката** описва движението — къде е тялото и колко бързо се движи — без да пита *защо*. Връзката е чрез производните от света на математиката: **скоростта** е производната на положението, **ускорението** — производната на скоростта.

### Движение с постоянно ускорение
Близо до земната повърхност гравитацията дава почти постоянно ускорение надолу **g ≈ 9.81 m/s²**. Тогава:
~~~
v(t) = v₀ + a·t
x(t) = x₀ + v₀·t + ½·a·t²
v² = v₀² + 2·a·(x − x₀)
~~~

### Свободно падане
Тяло, пуснато (v₀ = 0) от височина h, изминава \`h = ½·g·t²\`, следователно \`t = √(2h / g)\`. Падането от 20 m отнема около 2 s, а скоростта при удара е \`v = √(2gh)\` ≈ 19.8 m/s (≈ 71 km/h). Без въздух перото и чукът падат еднакво — прочутият опит на Дейвид Скот на Луната (Аполо 15, 1971).

### Хвърляне под ъгъл
Ключовата идея: движенията **по x и по y са независими**. Разлагаме началната скорост v под ъгъл θ:
- \`vx = v·cos θ\` — остава **постоянна** (няма сила по x)
- \`vy = v·sin θ\` — намалява с g, както при вертикално хвърляне

Оттам:
- време на полета: \`T = 2·v·sin θ / g\`
- максимална височина: \`H = (v·sin θ)² / (2g)\`
- **далечина**: \`R = v²·sin(2θ) / g\`

Траекторията е **парабола**. Далечината е максимална при **45°** (тогава sin 2θ = 1), а **допълнителните** ъгли (30° и 60°, 15° и 75°) дават еднаква далечина — но различна височина и време.

### Внимание: радиани!
\`math.sin\` и \`math.cos\` очакват **радиани**: 180° = π rad. Превръщай с \`math.radians(deg)\`. Това е една от най-честите грешки в научния код.

### Границите на модела
Реалните снаряди изпитват **въздушно съпротивление**, пропорционално приблизително на v² — тогава оптималният ъгъл е под 45°, а уравненията нямат проста формула. Решават се **числено** — точно това правим в следващите нива.

### Научи повече
- [Движение на снаряд (Wikipedia)](https://en.wikipedia.org/wiki/Projectile_motion)
- [PhET симулация „Projectile Motion“](https://phet.colorado.edu/en/simulations/projectile-motion)
`, md`
**Kinematics** describes motion — where a body is and how fast it moves — without asking *why*. The link is through the derivatives from the maths world: **velocity** is the derivative of position and **acceleration** the derivative of velocity.

### Motion with constant acceleration
Near the Earth’s surface gravity gives an almost constant downward acceleration **g ≈ 9.81 m/s²**. Then:
~~~
v(t) = v₀ + a·t
x(t) = x₀ + v₀·t + ½·a·t²
v² = v₀² + 2·a·(x − x₀)
~~~

### Free fall
A body dropped (v₀ = 0) from height h covers \`h = ½·g·t²\`, so \`t = √(2h / g)\`. Falling 20 m takes about 2 s and the impact speed is \`v = √(2gh)\` ≈ 19.8 m/s (≈ 71 km/h). Without air a feather and a hammer fall together — David Scott’s famous demonstration on the Moon (Apollo 15, 1971).

### Launching at an angle
The key idea: motion **along x and along y is independent**. Split the launch speed v at angle θ:
- \`vx = v·cos θ\` — stays **constant** (no force along x)
- \`vy = v·sin θ\` — decreases with g, like a vertical throw

From there:
- time of flight: \`T = 2·v·sin θ / g\`
- maximum height: \`H = (v·sin θ)² / (2g)\`
- **range**: \`R = v²·sin(2θ) / g\`

The path is a **parabola**. Range is greatest at **45°** (when sin 2θ = 1), and **complementary** angles (30° and 60°, 15° and 75°) give the same range — but different height and flight time.

### Careful: radians!
\`math.sin\` and \`math.cos\` expect **radians**: 180° = π rad. Convert with \`math.radians(deg)\`. This is one of the most common bugs in scientific code.

### Limits of the model
Real projectiles feel **air resistance**, roughly proportional to v² — then the best angle is below 45° and the equations have no simple formula. They are solved **numerically** — exactly what we do in the next levels.

### Learn more
- [Projectile motion (Wikipedia)](https://en.wikipedia.org/wiki/Projectile_motion)
- [PhET simulation “Projectile Motion”](https://phet.colorado.edu/en/simulations/projectile-motion)
`),
      example: {
        code: L(py`import math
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
    print(f'{angle:2}°: далечина {v*v*math.sin(2*th)/g:6.2f} m, височина {(v*math.sin(th))**2/(2*g):5.2f} m, полет {T:4.2f} s')

plt.xlabel('x, m'); plt.ylabel('y, m'); plt.legend(); plt.grid(True)
plt.title('Траектории при v = 20 m/s')
plt.show()`, py`import math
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
    print(f'{angle:2}°: range {v*v*math.sin(2*th)/g:6.2f} m, height {(v*math.sin(th))**2/(2*g):5.2f} m, flight {T:4.2f} s')

plt.xlabel('x, m'); plt.ylabel('y, m'); plt.legend(); plt.grid(True)
plt.title('Trajectories at v = 20 m/s')
plt.show()`)
      },
      quiz: [
        { q: L('При какъв ъгъл далечината на хвърляне е максимална (без съпротивление)?', 'At what angle is the range greatest (no air resistance)?'), options: ['30°', '45°', '60°', '90°'], answer: 1, explain: L('sin(2θ) е максимален при 2θ = 90°.', 'sin(2θ) is largest when 2θ = 90°.') },
        { q: L('Какви единици очаква math.sin?', 'What units does math.sin expect?'), options: [L('Градуси', 'Degrees'), L('Радиани', 'Radians'), L('Обороти', 'Turns'), L('Каквито искаш', 'Whatever you like')], answer: 1, explain: L('Преобразувай с math.radians().', 'Convert with math.radians().') },
        { q: L('Колко време пада тяло от 20 m (g ≈ 10)?', 'How long does a body take to fall 20 m (g ≈ 10)?'), options: ['1 s', '2 s', '4 s', '0.5 s'], answer: 1, explain: L('t = √(2·20/10) = √4 = 2 s.', 't = √(2·20/10) = √4 = 2 s.') },
        { q: L('Какво става с хоризонталната скорост на снаряда по време на полета (без въздух)?', 'What happens to a projectile’s horizontal velocity during flight (no air)?'), options: [L('Расте', 'It grows'), L('Намалява с g', 'It decreases by g'), L('Остава постоянна', 'It stays constant'), L('Става нула във върха', 'It becomes zero at the top')], answer: 2, explain: L('По x няма сила, затова vx не се променя.', 'There is no force along x, so vx does not change.') }
      ],
      challenge: {
        task: L(md`Напиши две функции (g по подразбиране 9.81):

1. \`fall_time(h, g=9.81)\` — време за свободно падане от височина h.
2. \`projectile_range(v, angle_deg, g=9.81)\` — далечина на снаряд, хвърлен под ъгъл в **градуси**.`, md`Write two functions (g defaults to 9.81):

1. \`fall_time(h, g=9.81)\` — the time to fall freely from height h.
2. \`projectile_range(v, angle_deg, g=9.81)\` — the range of a projectile launched at an angle in **degrees**.`),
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
        hints: [L('t = √(2h/g) → math.sqrt(2 * h / g)', 't = √(2h/g) → math.sqrt(2 * h / g)'), L('R = v² · sin(2θ) / g, θ в радиани.', 'R = v² · sin(2θ) / g, θ in radians.')],
        tests: [
          { name: 'fall_time(20, g=10)', code: py`assert abs(fall_time(20, g=10) - 2) < 1e-9` },
          { name: 'fall_time(0)', code: py`assert fall_time(0) == 0` },
          { name: L('далечина 45°', 'range 45°'), code: L(py`r = projectile_range(20, 45); assert abs(r - 400/9.81) < 1e-6, f'получих {r}'`, py`r = projectile_range(20, 45); assert abs(r - 400/9.81) < 1e-6, f'got {r}'`) },
          { name: '30° = 60°', code: L(py`assert abs(projectile_range(15, 30) - projectile_range(15, 60)) < 1e-9, 'допълнителните ъгли дават еднаква далечина'`, py`assert abs(projectile_range(15, 30) - projectile_range(15, 60)) < 1e-9, 'complementary angles give the same range'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 2
    {
      id: 'euler',
      title: L('Методът на Ойлер', 'Euler’s method'),
      emoji: '👣',
      xp: 90,
      source: L('Gingrich, §3.1.1 „Euler method“; McIntyre, гл. 5 (Euler’s Method, Euler’s Method in Python)', 'Gingrich, §3.1.1 “Euler method”; McIntyre, ch. 5 (Euler’s Method, Euler’s Method in Python)'),
      theory: L(md`
### Диференциални уравнения
Повечето закони на физиката не казват каква *е* величината, а как *се променя*:
- охлаждане по Нютон: \`dT/dt = −k·(T − T_среда)\`
- радиоактивен разпад: \`dN/dt = −λ·N\`
- втори закон на Нютон: \`dv/dt = F/m\`, \`dx/dt = v\`

Това са **обикновени диференциални уравнения (ОДУ)**: \`y' = f(t, y)\` плюс **начално условие** \`y(t₀) = y₀\`. Някои се решават аналитично (с „разделяне на променливите“ — McIntyre), но повечето реални — не.

### Идеята на Ойлер (1768 г.)
Ако знаеш къде си (\`y\`) и накъде вървиш (наклона \`f(t, y)\`), направи **малка стъпка** h по допирателната:
~~~
y(t + h) ≈ y(t) + h · f(t, y)
t ← t + h
~~~
Повтаряй стъпките, докато стигнеш желаното време. Това е буквално дефиницията на производна, обърната наобратно.

### Колко е точен?
Всяка стъпка прави малка грешка (~h²), а броят стъпки е ~1/h, затова **глобалната грешка е ~h** — методът е от **първи ред**. Наполовина по-малка стъпка → наполовина по-малка грешка, но двойно повече изчисления. За висока точност са нужни огромен брой стъпки.

### Стабилност
При твърде голяма стъпка решението може да **експлодира**, дори ако точното решение затихва. Пример: за \`y' = −k·y\` явният Ойлер е стабилен само при \`h < 2/k\`. Затова винаги проверявай резултата с по-малка стъпка.

### Системи от уравнения
Уравнения от втори ред (като \`x'' = −g\`) се свеждат до **система** от първи ред: състоянието става вектор \`(x, v)\` и се обновява заедно: \`x ← x + h·v\`, \`v ← v + h·a\`. Така McIntyre симулира гравитация и движение на много тела.

### Проверка с известен отговор
За \`y' = y\`, \`y(0) = 1\` точното решение е \`eᵗ\`. Ойлер с n стъпки до t = 1 дава \`(1 + 1/n)ⁿ\` — **същата граница от сложната лихва**, която видя в света на математиката! Тя клони към e отдолу.

### Научи повече
- [Метод на Ойлер (Wikipedia)](https://en.wikipedia.org/wiki/Euler_method)
- [Закон на Нютон за охлаждането (Wikipedia)](https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling)
`, md`
### Differential equations
Most laws of physics don’t tell you what a quantity *is*, but how it *changes*:
- Newton’s cooling: \`dT/dt = −k·(T − T_room)\`
- radioactive decay: \`dN/dt = −λ·N\`
- Newton’s second law: \`dv/dt = F/m\`, \`dx/dt = v\`

These are **ordinary differential equations (ODEs)**: \`y' = f(t, y)\` plus an **initial condition** \`y(t₀) = y₀\`. Some can be solved analytically (by “separation of variables” — McIntyre), but most real ones cannot.

### Euler’s idea (1768)
If you know where you are (\`y\`) and which way you are heading (the slope \`f(t, y)\`), take a **small step** h along the tangent:
~~~
y(t + h) ≈ y(t) + h · f(t, y)
t ← t + h
~~~
Repeat until you reach the time you want. It is literally the definition of the derivative, turned around.

### How accurate is it?
Each step makes a small error (~h²) and there are ~1/h steps, so the **global error is ~h** — the method is **first order**. Half the step → half the error, but twice the work. High accuracy needs a huge number of steps.

### Stability
With too large a step the solution can **blow up** even when the true solution decays. Example: for \`y' = −k·y\` explicit Euler is stable only if \`h < 2/k\`. So always check your result with a smaller step.

### Systems of equations
Second-order equations (like \`x'' = −g\`) are turned into a first-order **system**: the state becomes a vector \`(x, v)\` updated together: \`x ← x + h·v\`, \`v ← v + h·a\`. That’s how McIntyre simulates gravity and many-body motion.

### Checking against a known answer
For \`y' = y\`, \`y(0) = 1\` the exact solution is \`eᵗ\`. Euler with n steps up to t = 1 gives \`(1 + 1/n)ⁿ\` — **the same compound-interest limit** you met in the maths world! It approaches e from below.

### Learn more
- [Euler method (Wikipedia)](https://en.wikipedia.org/wiki/Euler_method)
- [Newton’s law of cooling (Wikipedia)](https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling)
`),
      example: {
        code: L(py`import math
import matplotlib.pyplot as plt

# Кафето изстива: dT/dt = -k (T - 20)
k, T, t, h = 0.1, 90.0, 0.0, 0.5
ts, Ts = [t], [T]
while t < 40:
    T = T + h * (-k * (T - 20))
    t += h
    ts.append(t); Ts.append(T)

exact = [20 + 70 * math.exp(-k * x) for x in ts]
plt.plot(ts, Ts, 'o', ms=3, label='Ойлер, h = 0.5')
plt.plot(ts, exact, label='точно решение')
plt.xlabel('минути'); plt.ylabel('°C'); plt.legend(); plt.title('Охлаждане на кафе')
plt.show()
print(f'След 40 мин: {Ts[-1]:.2f} °C (точно {exact[-1]:.2f})')

# Нестабилност: голяма стъпка
y, h = 1.0, 25.0          # h > 2/k = 20
for i in range(5):
    y = y + h * (-0.1 * y)
    print('стъпка', i + 1, 'y =', y)`, py`import math
import matplotlib.pyplot as plt

# Coffee cooling: dT/dt = -k (T - 20)
k, T, t, h = 0.1, 90.0, 0.0, 0.5
ts, Ts = [t], [T]
while t < 40:
    T = T + h * (-k * (T - 20))
    t += h
    ts.append(t); Ts.append(T)

exact = [20 + 70 * math.exp(-k * x) for x in ts]
plt.plot(ts, Ts, 'o', ms=3, label='Euler, h = 0.5')
plt.plot(ts, exact, label='exact solution')
plt.xlabel('minutes'); plt.ylabel('°C'); plt.legend(); plt.title('A cooling cup of coffee')
plt.show()
print(f'After 40 min: {Ts[-1]:.2f} °C (exact {exact[-1]:.2f})')

# Instability: a step that is too big
y, h = 1.0, 25.0          # h > 2/k = 20
for i in range(5):
    y = y + h * (-0.1 * y)
    print('step', i + 1, 'y =', y)`)
      },
      quiz: [
        { q: L('Каква е формулата за една стъпка на Ойлер?', 'What is the formula for one Euler step?'), options: ['y + f(t, y)', 'y + h·f(t, y)', 'y · h', 'y + h²·f'], answer: 1, explain: L('Новата стойност = старата + стъпка × наклон.', 'New value = old value + step × slope.') },
        { q: L('Какъв ред на точност има методът на Ойлер?', 'What order of accuracy does Euler’s method have?'), options: [L('Първи', 'First'), L('Втори', 'Second'), L('Четвърти', 'Fourth'), L('Точен', 'Exact')], answer: 0, explain: L('Глобалната грешка е пропорционална на h.', 'The global error is proportional to h.') },
        { q: L("Точното решение на y' = y, y(0)=1 е…", "The exact solution of y' = y, y(0)=1 is…"), options: ['t²', 'eᵗ', 'sin t', '1 + t'], answer: 1, explain: L('Функцията, равна на производната си, е експонентата.', 'The function equal to its own derivative is the exponential.') },
        { q: L("Какво може да стане с Ойлер при твърде голяма стъпка за y' = −k·y?", "What can happen to Euler with too large a step for y' = −k·y?"), options: [L('Нищо', 'Nothing'), L('Решението експлодира/осцилира', 'The solution blows up / oscillates'), L('Става по-точно', 'It becomes more accurate'), L('Python спира', 'Python stops')], answer: 1, explain: L('Явният Ойлер е стабилен само при h < 2/k.', 'Explicit Euler is only stable for h < 2/k.') }
      ],
      challenge: {
        task: L(md`Напиши \`euler(f, y0, t0, t1, n)\`, която решава \`y' = f(t, y)\` от t0 до t1 с **n** стъпки и връща **крайната** стойност y(t1).

\`euler(lambda t, y: y, 1, 0, 1, 1000)\` ≈ 2.7169 (близо до e)`, md`Write \`euler(f, y0, t0, t1, n)\` that solves \`y' = f(t, y)\` from t0 to t1 in **n** steps and returns the **final** value y(t1).

\`euler(lambda t, y: y, 1, 0, 1, 1000)\` ≈ 2.7169 (close to e)`),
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
        hints: [L('В цикъл n пъти: y = y + h * f(t, y), после t += h.', 'Loop n times: y = y + h * f(t, y), then t += h.')],
        tests: [
          { name: "y' = y", code: L(py`import math; r = euler(lambda t, y: y, 1, 0, 1, 1000); assert abs(r - math.e) < 0.002 and r < math.e, f'получих {r}'`, py`import math; r = euler(lambda t, y: y, 1, 0, 1, 1000); assert abs(r - math.e) < 0.002 and r < math.e, f'got {r}'`) },
          { name: "y' = 2t", code: L(py`r = euler(lambda t, y: 2*t, 0, 0, 2, 2000); assert abs(r - 4) < 0.01, f'очаквах ≈4, получих {r}'`, py`r = euler(lambda t, y: 2*t, 0, 0, 2, 2000); assert abs(r - 4) < 0.01, f'expected ≈4, got {r}'`) },
          { name: L('една стъпка', 'one step'), code: py`assert euler(lambda t, y: 3, 1, 0, 1, 1) == 4` }
        ]
      }
    },
    // ───────────────────────────────────────────── 3
    {
      id: 'rk4',
      title: L('Рунге–Кута 4', 'Runge–Kutta 4'),
      emoji: '🏎️',
      xp: 100,
      source: L('Gingrich, §3.1.2 „Fourth-order Runge-Kutta method“, §3.1.4 „Adaptive step size“, §3.1.5 „Python libraries for solving ODEs“', 'Gingrich, §3.1.2 “Fourth-order Runge-Kutta method”, §3.1.4 “Adaptive step size”, §3.1.5 “Python libraries for solving ODEs”'),
      theory: L(md`
Методът на Ойлер гледа наклона **само в началото** на стъпката и затова „изостава“ при кривите. Карл Рунге (1895) и Мартин Кута (1901) предложили да се пробва наклонът на **няколко места** в стъпката и да се усредни.

### Класическият RK4
~~~
k1 = f(t,       y)                 ← наклон в началото
k2 = f(t + h/2, y + h/2 · k1)      ← в средата, по k1
k3 = f(t + h/2, y + h/2 · k2)      ← в средата, по по-добрия k2
k4 = f(t + h,   y + h · k3)        ← в края
y  ← y + h/6 · (k1 + 2·k2 + 2·k3 + k4)
~~~
Теглата 1-2-2-1 (сбор 6) не са случайни: когато f зависи само от t, RK4 се свежда точно до **правилото на Симпсън** за интеграли. Затова интегрира полиноми до трета степен без грешка.

### Ред на точност
RK4 е метод от **четвърти ред**: глобалната грешка е ~h⁴. Половин стъпка → **16 пъти** по-малка грешка (2⁴). Цената е 4 изчисления на f на стъпка вместо 1, но при еднаква точност RK4 е многократно по-евтин: с 10 стъпки бие Ойлер с хиляди.

| Метод | Изчисления/стъпка | Грешка |
|---|---|---|
| Ойлер | 1 | ~h |
| Среднa точка (RK2) | 2 | ~h² |
| RK4 | 4 | ~h⁴ |

### Адаптивна стъпка
Защо да ползваш една и съща стъпка навсякъде? Когато решението е гладко, може да се „крачи“ смело; при рязка промяна — внимателно. Методите с **адаптивна стъпка** (Gingrich, §3.1.4) оценяват грешката на всяка стъпка — например сравнявайки решения от два различни реда (Рунге–Кута–Фелберг, Дорманд–Принс) — и автоматично я увеличават или намаляват.

### В реалната работа
Не пиши своя решател за сериозни задачи — ползвай \`scipy.integrate.solve_ivp\` (Gingrich, §3.1.5). По подразбиране той използва \`RK45\` (Дорманд–Принс) с адаптивна стъпка, а за „твърди“ (stiff) уравнения има неявни методи (\`Radau\`, \`BDF\`). Но да напишеш RK4 веднъж е най-добрият начин да разбереш какво става „под капака“.

### Научи повече
- [Runge–Kutta methods (Wikipedia)](https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods)
- [scipy.integrate.solve_ivp](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html)
`, md`
Euler’s method looks at the slope **only at the start** of the step, so it “lags behind” on curves. Carl Runge (1895) and Martin Kutta (1901) proposed sampling the slope at **several places** within the step and averaging.

### Classic RK4
~~~
k1 = f(t,       y)                 ← slope at the start
k2 = f(t + h/2, y + h/2 · k1)      ← at the middle, using k1
k3 = f(t + h/2, y + h/2 · k2)      ← at the middle, using the better k2
k4 = f(t + h,   y + h · k3)        ← at the end
y  ← y + h/6 · (k1 + 2·k2 + 2·k3 + k4)
~~~
The 1-2-2-1 weights (summing to 6) are no accident: when f depends only on t, RK4 reduces exactly to **Simpson’s rule** for integrals. That’s why it integrates polynomials up to degree three with no error.

### Order of accuracy
RK4 is a **fourth-order** method: the global error is ~h⁴. Half the step → **16 times** smaller error (2⁴). It costs 4 evaluations of f per step instead of 1, but for the same accuracy RK4 is far cheaper: with 10 steps it beats Euler with thousands.

| Method | Evaluations/step | Error |
|---|---|---|
| Euler | 1 | ~h |
| Midpoint (RK2) | 2 | ~h² |
| RK4 | 4 | ~h⁴ |

### Adaptive step size
Why use the same step everywhere? Where the solution is smooth you can stride boldly; where it changes sharply, carefully. **Adaptive** methods (Gingrich, §3.1.4) estimate the error of each step — for example by comparing solutions of two different orders (Runge–Kutta–Fehlberg, Dormand–Prince) — and grow or shrink the step automatically.

### In real work
Don’t write your own solver for serious problems — use \`scipy.integrate.solve_ivp\` (Gingrich, §3.1.5). By default it uses \`RK45\` (Dormand–Prince) with an adaptive step, and for “stiff” equations it offers implicit methods (\`Radau\`, \`BDF\`). But writing RK4 once is the best way to understand what happens under the hood.

### Learn more
- [Runge–Kutta methods (Wikipedia)](https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods)
- [scipy.integrate.solve_ivp](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html)
`),
      example: {
        code: L(py`import math

def euler_step(f, t, y, h):
    return y + h * f(t, y)

def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h/2 * k1)
    k3 = f(t + h/2, y + h/2 * k2)
    k4 = f(t + h, y + h * k3)
    return y + h/6 * (k1 + 2*k2 + 2*k3 + k4)

f = lambda t, y: y
print('   n   грешка Ойлер    грешка RK4')
for n in [5, 10, 20, 40]:
    h = 1 / n
    ye = yr = 1.0
    for i in range(n):
        ye = euler_step(f, i*h, ye, h)
        yr = rk4_step(f, i*h, yr, h)
    print(f'{n:4}   {abs(ye-math.e):.2e}        {abs(yr-math.e):.2e}')
print('Удвояване на n: Ойлер → грешката /2, RK4 → /16')`, py`import math

def euler_step(f, t, y, h):
    return y + h * f(t, y)

def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h/2 * k1)
    k3 = f(t + h/2, y + h/2 * k2)
    k4 = f(t + h, y + h * k3)
    return y + h/6 * (k1 + 2*k2 + 2*k3 + k4)

f = lambda t, y: y
print('   n   Euler error     RK4 error')
for n in [5, 10, 20, 40]:
    h = 1 / n
    ye = yr = 1.0
    for i in range(n):
        ye = euler_step(f, i*h, ye, h)
        yr = rk4_step(f, i*h, yr, h)
    print(f'{n:4}   {abs(ye-math.e):.2e}        {abs(yr-math.e):.2e}')
print('Doubling n: Euler → error /2, RK4 → /16')`)
      },
      quiz: [
        { q: L('Колко оценки на наклона прави RK4 на стъпка?', 'How many slope evaluations does RK4 make per step?'), options: ['1', '2', '4', '6'], answer: 2, explain: L('k1, k2, k3, k4.', 'k1, k2, k3, k4.') },
        { q: L('Ако намалим h наполовина, грешката на RK4 намалява около…', 'If h is halved, the RK4 error drops by about…'), options: [L('2 пъти', '2×'), L('4 пъти', '4×'), L('16 пъти', '16×'), L('не се променя', 'no change')], answer: 2, explain: L('Четвърти ред: 2⁴ = 16.', 'Fourth order: 2⁴ = 16.') },
        { q: L('С какви тегла се усредняват k1..k4?', 'With what weights are k1..k4 averaged?'), options: ['1,1,1,1', '1,2,2,1', '1,3,3,1', '2,1,1,2'], answer: 1, explain: 'y + h/6·(k1 + 2k2 + 2k3 + k4).' },
        { q: L('Какво използва по подразбиране scipy.integrate.solve_ivp?', 'What does scipy.integrate.solve_ivp use by default?'), options: [L('Ойлер', 'Euler'), L('RK45 с адаптивна стъпка', 'RK45 with an adaptive step'), L('Монте Карло', 'Monte Carlo'), L('Бисекция', 'Bisection')], answer: 1, explain: L('Методът на Дорманд–Принс (RK45) оценява грешката и мени стъпката.', 'The Dormand–Prince method (RK45) estimates the error and adjusts the step.') }
      ],
      challenge: {
        task: L(md`Напиши \`rk4_step(f, t, y, h)\` — **една** стъпка на RK4. Функцията \`solve_rk4(f, y0, t0, t1, n)\` (вече дадена) прави n стъпки и връща крайното y.

С \`solve_rk4(lambda t, y: y, 1, 0, 1, 10)\` грешката спрямо e трябва да е под \`1e-5\`.`, md`Write \`rk4_step(f, t, y, h)\` — **one** RK4 step. The function \`solve_rk4(f, y0, t0, t1, n)\` (already given) takes n steps and returns the final y.

With \`solve_rk4(lambda t, y: y, 1, 0, 1, 10)\` the error against e must be below \`1e-5\`.`),
        starter: L(py`import math

def rk4_step(f, t, y, h):
    return y + h * f(t, y)   # това е Ойлер — направи го RK4!

def solve_rk4(f, y0, t0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y = rk4_step(f, t, y, h)
        t += h
    return y

print(abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e))`, py`import math

def rk4_step(f, t, y, h):
    return y + h * f(t, y)   # this is Euler — make it RK4!

def solve_rk4(f, y0, t0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y = rk4_step(f, t, y, h)
        t += h
    return y

print(abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e))`),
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
        hints: [L('Копирай формулите за k1…k4 от теорията.', 'Copy the k1…k4 formulas from the theory.'), L('Внимание: k2 и k3 са в t + h/2.', 'Careful: k2 and k3 are at t + h/2.')],
        tests: [
          { name: L("y' = y, 10 стъпки", "y' = y, 10 steps"), code: L(py`err = abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e); assert err < 1e-5, f'грешка {err:.2e} — още е Ойлер?'`, py`err = abs(solve_rk4(lambda t, y: y, 1, 0, 1, 10) - math.e); assert err < 1e-5, f'error {err:.2e} — still Euler?'`) },
          { name: "y' = cos t", code: py`assert abs(solve_rk4(lambda t, y: math.cos(t), 0, 0, math.pi/2, 20) - 1) < 1e-6` },
          { name: L('полином е точен', 'exact for a polynomial'), code: L(py`assert abs(rk4_step(lambda t, y: 3*t*t, 0, 0, 1) - 1) < 1e-12, 'RK4 интегрира точно 3t² за една стъпка'`, py`assert abs(rk4_step(lambda t, y: 3*t*t, 0, 0, 1) - 1) < 1e-12, 'RK4 integrates 3t² exactly in one step'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 4
    {
      id: 'roots',
      title: L('Ловец на корени', 'Root hunter'),
      emoji: '🎣',
      xp: 90,
      source: L('Gingrich, §2.2 „Solutions of Nonlinear Algebraic Equations“ (§2.2.1 Root finding, a pathological case)', 'Gingrich, §2.2 “Solutions of Nonlinear Algebraic Equations” (§2.2.1 Root finding, a pathological case)'),
      theory: L(md`
### Защо ни трябват корени
Много задачи се свеждат до \`f(x) = 0\`: кога снарядът пада обратно на земята, при какъв ъгъл далечината е 100 m, равновесна температура, енергийни нива в квантова яма, вътрешна норма на възвръщаемост. Уравнения като \`cos x = x\` или \`x·eˣ = 2\` **нямат формула** — решават се **числено**.

### Бисекция (разполовяване)
Опира се на **теоремата на Болцано**: ако f е непрекъсната и \`f(a)\` и \`f(b)\` имат **различни знаци**, между a и b има поне един корен.
1. Провери, че \`f(a)·f(b) < 0\` (иначе спри с грешка).
2. Вземи средата \`m = (a + b) / 2\`.
3. Ако \`f(a)·f(m) ≤ 0\`, коренът е в [a, m] → \`b = m\`; иначе в [m, b] → \`a = m\`.
4. Повтаряй, докато \`b − a < tol\`.

Всяка стъпка разполовява интервала — след 20 стъпки той е **милион пъти** по-малък, а след ~50 стигаме границата на точността на float. Бавен, но **гарантирано** сходящ се: никога не „избягва“.

### Нютон–Рафсон
Използва и наклона: от текущото x следвай **допирателната** до пресичането ѝ с оста:
~~~
x ← x − f(x) / f'(x)
~~~
Близо до корена броят верни цифри приблизително се **удвоява** на всяка стъпка (квадратична сходимост) — 5–6 итерации стигат за 15 цифри. Вавилонският метод за \`√2\` всъщност е Нютон за \`x² − 2 = 0\`.

**Рисковете** (Gingrich показва „патологичен случай“): ако \`f'(x) ≈ 0\`, скокът е огромен; при лошо начално приближение методът може да осцилира или да отиде към друг корен.

### Практиката: комбинирай
Професионалните решатели (\`scipy.optimize.brentq\`, метод на Брент) съчетават сигурността на бисекцията със скоростта на по-бързи методи. Правило: първо **обгради** корена (намери смяна на знака), после го прецизирай.

### Научи повече
- [Метод на бисекцията (Wikipedia)](https://en.wikipedia.org/wiki/Bisection_method)
- [Метод на Нютон (Wikipedia)](https://en.wikipedia.org/wiki/Newton%27s_method)
- [scipy.optimize.brentq](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.brentq.html)
`, md`
### Why we need roots
Many problems boil down to \`f(x) = 0\`: when a projectile lands, at what angle the range is 100 m, an equilibrium temperature, energy levels in a quantum well, the internal rate of return. Equations such as \`cos x = x\` or \`x·eˣ = 2\` **have no formula** — they are solved **numerically**.

### Bisection
Based on **Bolzano’s theorem**: if f is continuous and \`f(a)\` and \`f(b)\` have **opposite signs**, there is at least one root between a and b.
1. Check that \`f(a)·f(b) < 0\` (otherwise stop with an error).
2. Take the midpoint \`m = (a + b) / 2\`.
3. If \`f(a)·f(m) ≤ 0\`, the root is in [a, m] → \`b = m\`; otherwise in [m, b] → \`a = m\`.
4. Repeat until \`b − a < tol\`.

Each step halves the interval — after 20 steps it is **a million times** smaller, and after ~50 we hit the limit of float precision. Slow but **guaranteed** to converge: it never “runs away”.

### Newton–Raphson
Uses the slope as well: from the current x follow the **tangent** down to where it crosses the axis:
~~~
x ← x − f(x) / f'(x)
~~~
Near the root the number of correct digits roughly **doubles** every step (quadratic convergence) — 5–6 iterations give 15 digits. The Babylonian method for \`√2\` is in fact Newton applied to \`x² − 2 = 0\`.

**The risks** (Gingrich shows a “pathological case”): if \`f'(x) ≈ 0\`, the jump is huge; with a poor starting guess the method can oscillate or head to a different root.

### In practice: combine
Professional solvers (\`scipy.optimize.brentq\`, Brent’s method) combine the safety of bisection with the speed of faster methods. Rule of thumb: first **bracket** the root (find a sign change), then refine it.

### Learn more
- [Bisection method (Wikipedia)](https://en.wikipedia.org/wiki/Bisection_method)
- [Newton’s method (Wikipedia)](https://en.wikipedia.org/wiki/Newton%27s_method)
- [scipy.optimize.brentq](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.brentq.html)
`),
      example: {
        code: L(py`import math

def newton(f, df, x, steps=6):
    for i in range(steps):
        x = x - f(x) / df(x)
        print(f'стъпка {i+1}: x = {x:.15f}')
    return x

# √2 като корен на x² - 2 (вавилонският метод)
newton(lambda x: x*x - 2, lambda x: 2*x, 1.0)
print('math.sqrt(2) =', math.sqrt(2))

# бисекция: колко стъпки за точност 1e-10 върху [0, 1]?
print('Нужни стъпки:', math.ceil(math.log2(1 / 1e-10)))`, py`import math

def newton(f, df, x, steps=6):
    for i in range(steps):
        x = x - f(x) / df(x)
        print(f'step {i+1}: x = {x:.15f}')
    return x

# √2 as the root of x² - 2 (the Babylonian method)
newton(lambda x: x*x - 2, lambda x: 2*x, 1.0)
print('math.sqrt(2) =', math.sqrt(2))

# bisection: how many steps for 1e-10 accuracy on [0, 1]?
print('Steps needed:', math.ceil(math.log2(1 / 1e-10)))`)
      },
      quiz: [
        { q: L('Какво условие гарантира корен в [a, b] за непрекъсната f?', 'What condition guarantees a root in [a, b] for a continuous f?'), options: ['f(a) = f(b)', 'f(a)·f(b) < 0', 'f(a) > 0', "f'(a) = 0"], answer: 1, explain: L('Различни знаци → кривата пресича оста (теорема на Болцано).', 'Opposite signs → the curve crosses the axis (Bolzano’s theorem).') },
        { q: L('С колко се намалява интервалът на всяка стъпка на бисекцията?', 'By how much does the interval shrink each bisection step?'), options: [L('С 10%', 'By 10%'), L('Наполовина', 'By half'), L('4 пъти', '4×'), L('Не е известно', 'Unknown')], answer: 1, explain: L('Затова след 20 стъпки интервалът е ~милион пъти по-малък.', 'So after 20 steps the interval is ~a million times smaller.') },
        { q: L('Кога Нютон може да се провали?', 'When can Newton’s method fail?'), options: [L("Когато f'(x) ≈ 0", "When f'(x) ≈ 0"), L('Никога', 'Never'), L('Само при полиноми', 'Only for polynomials'), L('Когато f(x) > 0', 'When f(x) > 0')], answer: 0, explain: L('Делим на производната — близо до 0 скокът е огромен.', 'We divide by the derivative — near 0 the jump is huge.') },
        { q: L('Колко бързо се сближава Нютон близо до корена?', 'How fast does Newton converge near a root?'), options: [L('Линейно', 'Linearly'), L('Квадратично — цифрите се удвояват', 'Quadratically — digits double'), L('Никак', 'Not at all'), L('Като бисекцията', 'Like bisection')], answer: 1, explain: L('Затова 5–6 стъпки стигат за пълна точност.', 'That’s why 5–6 steps reach full precision.') }
      ],
      challenge: {
        task: L(md`Напиши \`bisect(f, a, b, tol=1e-10)\`, която връща корен на f в [a, b] по метода на бисекцията.
- Ако \`f(a)\` и \`f(b)\` са с **еднакви** знаци → \`raise ValueError\`.

Тест: коренът на \`cos(x) - x\` в [0, 1] е ≈ **0.7390851332**.`, md`Write \`bisect(f, a, b, tol=1e-10)\` that returns a root of f in [a, b] using bisection.
- If \`f(a)\` and \`f(b)\` have the **same** sign → \`raise ValueError\`.

Test: the root of \`cos(x) - x\` in [0, 1] is ≈ **0.7390851332**.`),
        starter: L(py`import math

def bisect(f, a, b, tol=1e-10):
    while b - a > tol:
        m = (a + b) / 2
        # реши коя половина да запазиш
        break
    return (a + b) / 2

print(bisect(lambda x: math.cos(x) - x, 0, 1))`, py`import math

def bisect(f, a, b, tol=1e-10):
    while b - a > tol:
        m = (a + b) / 2
        # decide which half to keep
        break
    return (a + b) / 2

print(bisect(lambda x: math.cos(x) - x, 0, 1))`),
        solution: L(py`import math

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

print(bisect(lambda x: math.cos(x) - x, 0, 1))`, py`import math

def bisect(f, a, b, tol=1e-10):
    if f(a) * f(b) > 0:
        raise ValueError('f(a) and f(b) must have opposite signs')
    while b - a > tol:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2

print(bisect(lambda x: math.cos(x) - x, 0, 1))`),
        hints: [L('Ако f(a) * f(m) <= 0, коренът е вляво: b = m; иначе a = m.', 'If f(a) * f(m) <= 0 the root is on the left: b = m; otherwise a = m.'), L('Провери знаците преди цикъла и хвърли ValueError.', 'Check the signs before the loop and raise ValueError.')],
        tests: [
          { name: 'cos x = x', code: L(py`r = bisect(lambda x: math.cos(x) - x, 0, 1); assert abs(r - 0.7390851332) < 1e-8, f'получих {r}'`, py`r = bisect(lambda x: math.cos(x) - x, 0, 1); assert abs(r - 0.7390851332) < 1e-8, f'got {r}'`) },
          { name: '√2', code: py`assert abs(bisect(lambda x: x*x - 2, 0, 2) - math.sqrt(2)) < 1e-8` },
          { name: 'ValueError', code: L(py`try:
    bisect(lambda x: x*x + 1, -1, 1)
    assert False, 'трябваше да има ValueError'
except ValueError:
    pass`, py`try:
    bisect(lambda x: x*x + 1, -1, 1)
    assert False, 'expected a ValueError'
except ValueError:
    pass`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 5
    {
      id: 'montecarlo',
      title: L('Казино Монте Карло', 'Casino Monte Carlo'),
      emoji: '🎲',
      xp: 100,
      source: L('Gingrich, гл. 5 „Monte Carlo methods“ (§5.3.1 uniform sampling, §5.3.6 Monte Carlo in multiple dimensions)', 'Gingrich, ch. 5 “Monte Carlo methods” (§5.3.1 uniform sampling, §5.3.6 Monte Carlo in multiple dimensions)'),
      theory: L(md`
**Методите Монте Карло** решават задачи с помощта на **случайни числа**. Развиват ги Станислав Улам и Джон фон Нойман в Лос Аламос в края на 40-те години на XX век за симулации на движението на неутрони, а името — по казиното в Монако — предлага колегата им Никълъс Метрополис.

### Оценка на π („уцели или пропусни“)
Хвърляй случайни точки в квадрата [0,1]×[0,1]. Четвърт кръгът \`x² + y² ≤ 1\` заема площ π/4, затова делът на точките в него е ≈ π/4:
~~~
π ≈ 4 · (точки в кръга) / (всички точки)
~~~

### Интеграл чрез средна стойност
Средната стойност на f върху [a, b] умножена по ширината дава интеграла. Взимаме N **равномерно** случайни точки:
~~~
∫ₐᵇ f(x) dx ≈ (b − a) · (1/N) · Σ f(xᵢ)
~~~

### Колко е точно?
По **централната гранична теорема** грешката е около \`σ/√N\` — намалява като **1/√N**. За 10 пъти по-точно трябват **100 пъти** повече точки. В едно измерение това е много по-лошо от средната сума (~1/N²).

### Тогава защо?
Защото скоростта 1/√N **не зависи от броя измерения** (Gingrich, §5.3.6). Решетка с 10 точки по всяка ос в 10 измерения има 10¹⁰ възела, а Монте Карло се интересува само от броя проби. Затова се ползва във физиката на частиците, финансите (оценка на опции), компютърната графика (ray tracing) и машинното обучение.

### Намаляване на дисперсията
Вместо повече точки може да се ползват **по-умни** точки: **importance sampling** (повече проби там, където f е голяма) и **stratified sampling** (по равно във всяка подобласт) — и двете са в Gingrich, §5.3.

### Повторяемост (seed)
Компютърните „случайни“ числа са **псевдослучайни** — генерират се от детерминиран алгоритъм (в Python: Mersenne Twister). \`random.Random(42)\` задава **зърно** и прави поредицата повторяема — задължително за тестове и научни резултати.

### Научи повече
- [Метод Монте Карло (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_method)
- [Монте Карло интегриране (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_integration)
- [Модулът random](https://docs.python.org/3/library/random.html)
`, md`
**Monte Carlo methods** solve problems with **random numbers**. Stanisław Ulam and John von Neumann developed them at Los Alamos in the late 1940s to simulate neutron transport, and their colleague Nicholas Metropolis suggested the name — after the casino in Monaco.

### Estimating π (“hit or miss”)
Throw random points into the square [0,1]×[0,1]. The quarter circle \`x² + y² ≤ 1\` has area π/4, so the share of points inside it is ≈ π/4:
~~~
π ≈ 4 · (points inside) / (all points)
~~~

### Integrals via the mean value
The average of f over [a, b] times the width gives the integral. Take N **uniformly** random points:
~~~
∫ₐᵇ f(x) dx ≈ (b − a) · (1/N) · Σ f(xᵢ)
~~~

### How accurate is it?
By the **central limit theorem** the error is about \`σ/√N\` — it shrinks like **1/√N**. To be 10 times more accurate you need **100 times** more points. In one dimension that is much worse than the midpoint sum (~1/N²).

### Then why bother?
Because the 1/√N rate **does not depend on the number of dimensions** (Gingrich, §5.3.6). A grid with 10 points per axis in 10 dimensions has 10¹⁰ nodes, while Monte Carlo only cares about the number of samples. That’s why it is used in particle physics, finance (option pricing), computer graphics (ray tracing) and machine learning.

### Variance reduction
Instead of more points you can use **smarter** points: **importance sampling** (more samples where f is large) and **stratified sampling** (equal samples in each sub-region) — both covered in Gingrich, §5.3.

### Reproducibility (seed)
Computer “random” numbers are **pseudo-random** — produced by a deterministic algorithm (Python uses the Mersenne Twister). \`random.Random(42)\` sets a **seed** and makes the sequence repeatable — essential for tests and scientific results.

### Learn more
- [Monte Carlo method (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_method)
- [Monte Carlo integration (Wikipedia)](https://en.wikipedia.org/wiki/Monte_Carlo_integration)
- [The random module](https://docs.python.org/3/library/random.html)
`),
      example: {
        code: L(py`import random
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
for n in [100, 10_000, 1_000_000]:
    hits = sum(1 for _ in range(n) if rng.random()**2 + rng.random()**2 <= 1)
    print(f'N = {n:>9,}: π ≈ {4 * hits / n:.5f}')

plt.figure(figsize=(4, 4))
plt.scatter(inside_x, inside_y, s=2, c='tab:blue')
plt.scatter(out_x, out_y, s=2, c='tab:orange')
plt.title(f'π ≈ {pi_est}')
plt.show()`, py`import random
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
for n in [100, 10_000, 1_000_000]:
    hits = sum(1 for _ in range(n) if rng.random()**2 + rng.random()**2 <= 1)
    print(f'N = {n:>9,}: π ≈ {4 * hits / n:.5f}')

plt.figure(figsize=(4, 4))
plt.scatter(inside_x, inside_y, s=2, c='tab:blue')
plt.scatter(out_x, out_y, s=2, c='tab:orange')
plt.title(f'π ≈ {pi_est}')
plt.show()`)
      },
      quiz: [
        { q: L('Как намалява грешката на Монте Карло с броя точки N?', 'How does the Monte Carlo error shrink with the number of points N?'), options: ['1/N', '1/√N', '1/N²', L('не намалява', 'it doesn’t')], answer: 1, explain: L('4 пъти повече точки → 2 пъти по-малка грешка.', '4× more points → 2× smaller error.') },
        { q: L('Защо Монте Карло е полезен за многомерни интеграли?', 'Why is Monte Carlo useful for high-dimensional integrals?'), options: [L('По-точен е в 1D', 'It is more accurate in 1D'), L('Скоростта на сходимост не зависи от измеренията', 'Its convergence rate does not depend on the dimension'), L('Не ползва случайни числа', 'It uses no random numbers'), L('Работи само в 2D', 'It only works in 2D')], answer: 1, explain: L('Решетъчните методи експлодират с измеренията, МК — не.', 'Grid methods explode with dimension, MC does not.') },
        { q: L('За какво служи seed?', 'What is a seed for?'), options: [L('Ускорява кода', 'It speeds the code up'), L('Прави резултата повторяем', 'It makes results repeatable'), L('Увеличава точността', 'It increases accuracy'), L('Нищо', 'Nothing')], answer: 1, explain: L('Същото зърно → същата поредица числа.', 'Same seed → same sequence of numbers.') },
        { q: L('Колко пъти повече точки трябват за 10 пъти по-малка грешка?', 'How many times more points for a 10× smaller error?'), options: ['10', '20', '100', '1000'], answer: 2, explain: L('Грешката ~1/√N → 10² = 100.', 'Error ~1/√N → 10² = 100.') }
      ],
      challenge: {
        task: L(md`Напиши \`mc_integrate(f, a, b, n, seed=0)\`, която оценява ∫ₐᵇ f(x) dx по метода Монте Карло с **n** случайни точки. Използвай \`rng = random.Random(seed)\` и \`rng.uniform(a, b)\`.

\`mc_integrate(lambda x: x*x, 0, 3, 200000)\` ≈ 9`, md`Write \`mc_integrate(f, a, b, n, seed=0)\` that estimates ∫ₐᵇ f(x) dx by Monte Carlo with **n** random points. Use \`rng = random.Random(seed)\` and \`rng.uniform(a, b)\`.

\`mc_integrate(lambda x: x*x, 0, 3, 200000)\` ≈ 9`),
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
        hints: [L('Събери f(rng.uniform(a, b)) n пъти.', 'Sum f(rng.uniform(a, b)) n times.'), L('Резултат: (b - a) * сбор / n', 'Result: (b - a) * total / n')],
        tests: [
          { name: L('∫x² от 0 до 3 ≈ 9', '∫x² from 0 to 3 ≈ 9'), code: L(py`r = mc_integrate(lambda x: x*x, 0, 3, 200000); assert abs(r - 9) < 0.1, f'получих {r}'`, py`r = mc_integrate(lambda x: x*x, 0, 3, 200000); assert abs(r - 9) < 0.1, f'got {r}'`) },
          { name: L('константа', 'constant'), code: L(py`assert abs(mc_integrate(lambda x: 2, 1, 4, 100) - 6) < 1e-9, 'интеграл от константа е точен'`, py`assert abs(mc_integrate(lambda x: 2, 1, 4, 100) - 6) < 1e-9, 'the integral of a constant is exact'`) },
          { name: L('повторяемост', 'reproducible'), code: L(py`assert mc_integrate(lambda x: x, 0, 1, 500, seed=7) == mc_integrate(lambda x: x, 0, 1, 500, seed=7), 'използвай random.Random(seed)'`, py`assert mc_integrate(lambda x: x, 0, 1, 500, seed=7) == mc_integrate(lambda x: x, 0, 1, 500, seed=7), 'use random.Random(seed)'`) }
        ]
      }
    },
    // ───────────────────────────────────────────── 6 BOSS
    {
      id: 'orbit',
      title: L('БОС: Орбитален полет', 'BOSS: Orbital flight'),
      emoji: '🛰️',
      boss: true,
      xp: 160,
      source: L('Gingrich, §3.1.3 „Leap-frog and Verlet algorithms“; McIntyre, гл. 5 (Simulating Gravity Between Bodies, The Chaos of the n-Body Problem)', 'Gingrich, §3.1.3 “Leap-frog and Verlet algorithms”; McIntyre, ch. 5 (Simulating Gravity Between Bodies, The Chaos of the n-Body Problem)'),
      theory: L(md`
### Законът на гравитацията
По Нютон тяло с маса M привлича друго със сила, обратно пропорционална на квадрата на разстоянието. Ускорението на малко тяло около M в началото на координатите е:
~~~
a = −G·M · r / |r|³          (вектор, сочещ към центъра)
~~~
За удобство използваме **естествени единици** \`G·M = 1\`. Тогава начална позиция (1, 0) и скорост (0, 1) дават **кръгова орбита** с радиус 1 и период 2π (от \`v = √(GM/r)\`).

### Защо Ойлер се проваля
Явният Ойлер систематично **добавя енергия**: всяка стъпка избутва тялото малко навън, затова орбитата се превръща в **разширяваща се спирала**. Колкото и да намаляваш стъпката, след достатъчно обиколки грешката се натрупва.

### Скоростен Верле (velocity Verlet)
Методът на Верле (Лу Верле, 1967, молекулна динамика) обновява позицията и скоростта „на скокове“ (leap-frog):
~~~
v ← v + ½·a(x)·dt        ← половин удар на скоростта
x ← x + v·dt             ← пълна стъпка на позицията
v ← v + ½·a(x)·dt        ← втори половин удар с НОВОТО ускорение
~~~
Струва **едно** изчисление на силата на стъпка (колкото Ойлер), но е от **втори ред** и — най-важното — е **симплектичен**: запазва геометрията на механиката (фазовия обем). Енергията не дрейфа, а само леко трепти около вярната стойност, дори след милиони стъпки. Затова точно този метод движи симулациите на Слънчевата система, галактики и молекули.

### Запазващи се величини — твоят тест
Физиката ни дава безплатни проверки: в затворена система **енергията** и **моментът на импулса** се запазват. Ако в симулацията ти те се менят систематично, методът (или кодът) греши.

### Повече тела — хаос
С две тела орбитите са елипси (законите на Кеплер). С **три и повече** няма общо решение във формули, а движението често е **хаотично**: нищожна промяна в началните условия води до напълно различно бъдеще (McIntyre, „The Chaos of the n-Body Problem“). Числените методи са единственият път.

### Научи повече
- [Verlet integration (Wikipedia)](https://en.wikipedia.org/wiki/Verlet_integration)
- [Симплектичен интегратор (Wikipedia)](https://en.wikipedia.org/wiki/Symplectic_integrator)
- [Задача за n тела (Wikipedia)](https://en.wikipedia.org/wiki/N-body_problem)
`, md`
### The law of gravity
According to Newton, a body of mass M attracts another with a force inversely proportional to the square of the distance. The acceleration of a small body around M at the origin is:
~~~
a = −G·M · r / |r|³          (a vector pointing to the centre)
~~~
For convenience we use **natural units** \`G·M = 1\`. Then a starting position (1, 0) and velocity (0, 1) give a **circular orbit** of radius 1 and period 2π (from \`v = √(GM/r)\`).

### Why Euler fails
Explicit Euler systematically **adds energy**: each step nudges the body slightly outwards, so the orbit turns into a **widening spiral**. However much you shrink the step, after enough laps the error piles up.

### Velocity Verlet
Verlet’s method (Loup Verlet, 1967, molecular dynamics) updates position and velocity in a “leap-frog” fashion:
~~~
v ← v + ½·a(x)·dt        ← half a kick to the velocity
x ← x + v·dt             ← a full drift of the position
v ← v + ½·a(x)·dt        ← the second half-kick with the NEW acceleration
~~~
It costs **one** force evaluation per step (like Euler) but is **second order** and — most importantly — **symplectic**: it preserves the geometry of mechanics (phase-space volume). The energy does not drift, it only wobbles slightly around the true value, even after millions of steps. That’s why this very method drives simulations of the solar system, galaxies and molecules.

### Conserved quantities — your test
Physics gives you free checks: in a closed system **energy** and **angular momentum** are conserved. If your simulation changes them systematically, the method (or the code) is wrong.

### More bodies — chaos
With two bodies orbits are ellipses (Kepler’s laws). With **three or more** there is no general formula, and motion is often **chaotic**: a tiny change in the starting conditions leads to a completely different future (McIntyre, “The Chaos of the n-Body Problem”). Numerical methods are the only way.

### Learn more
- [Verlet integration (Wikipedia)](https://en.wikipedia.org/wiki/Verlet_integration)
- [Symplectic integrator (Wikipedia)](https://en.wikipedia.org/wiki/Symplectic_integrator)
- [n-body problem (Wikipedia)](https://en.wikipedia.org/wiki/N-body_problem)
`),
      example: {
        code: L(py`import math
import matplotlib.pyplot as plt

def acc(x, y):
    r3 = (x*x + y*y) ** 1.5
    return -x / r3, -y / r3

def energy(x, y, vx, vy):
    return 0.5 * (vx*vx + vy*vy) - 1 / math.hypot(x, y)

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
    print(f'{method:6}: енергия в края = {energy(x, y, vx, vy):+.4f} (в началото -0.5000)')
    return xs, ys

plt.figure(figsize=(5, 5))
for m in ['euler', 'verlet']:
    xs, ys = simulate(m)
    plt.plot(xs, ys, label=m, lw=1)
plt.plot(0, 0, 'o', c='gold', ms=12)
plt.axis('equal'); plt.legend(); plt.title('Ойлер срещу Верле')
plt.show()`, py`import math
import matplotlib.pyplot as plt

def acc(x, y):
    r3 = (x*x + y*y) ** 1.5
    return -x / r3, -y / r3

def energy(x, y, vx, vy):
    return 0.5 * (vx*vx + vy*vy) - 1 / math.hypot(x, y)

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
    print(f'{method:6}: final energy = {energy(x, y, vx, vy):+.4f} (initially -0.5000)')
    return xs, ys

plt.figure(figsize=(5, 5))
for m in ['euler', 'verlet']:
    xs, ys = simulate(m)
    plt.plot(xs, ys, label=m, lw=1)
plt.plot(0, 0, 'o', c='gold', ms=12)
plt.axis('equal'); plt.legend(); plt.title('Euler versus Verlet')
plt.show()`)
      },
      quiz: [
        { q: L('Какво се случва с орбитата при метода на Ойлер?', 'What happens to the orbit with Euler’s method?'), options: [L('Остава идеална', 'It stays perfect'), L('Спирала навън — енергията расте', 'It spirals outwards — energy grows'), L('Пада в Слънцето веднага', 'It falls into the Sun at once'), L('Става квадрат', 'It becomes a square')], answer: 1, explain: L('Явният Ойлер не пази енергията и орбитата се разширява.', 'Explicit Euler does not conserve energy and the orbit widens.') },
        { q: L('Как се нарича класът методи като Верле, които пазят енергията дълго?', 'What is the class of methods like Verlet that preserve energy over long times?'), options: [L('Експлицитни', 'Explicit'), L('Симплектични', 'Symplectic'), L('Стохастични', 'Stochastic'), L('Спектрални', 'Spectral')], answer: 1, explain: L('Симплектичните интегратори пазят фазовия обем.', 'Symplectic integrators preserve phase-space volume.') },
        { q: L('Какъв е периодът на кръговата орбита с r=1, v=1, GM=1?', 'What is the period of the circular orbit with r=1, v=1, GM=1?'), options: ['1', 'π', '2π', '4π'], answer: 2, explain: L('T = 2πr / v = 2π.', 'T = 2πr / v = 2π.') },
        { q: L('Колко изчисления на силата прави velocity Verlet на стъпка (при преизползване)?', 'How many force evaluations does velocity Verlet need per step (with reuse)?'), options: ['1', '2', '4', '0'], answer: 0, explain: L('Новото ускорение от края на стъпката се ползва и за началото на следващата.', 'The new acceleration at the end of a step is reused at the start of the next.') }
      ],
      challenge: {
        task: L(md`Напиши \`verlet_orbit(steps, dt)\`, която симулира тяло с начало x=(1,0), v=(0,1), GM=1 по метода **velocity Verlet** и връща **списък с радиусите** \`|r|\` след всяка стъпка (дължина = steps).

За кръгова орбита всички радиуси трябва да останат близо до 1 — дори след хиляди стъпки!`, md`Write \`verlet_orbit(steps, dt)\` that simulates a body starting at x=(1,0), v=(0,1), GM=1 using **velocity Verlet** and returns a **list of radii** \`|r|\` after each step (length = steps).

For a circular orbit every radius must stay close to 1 — even after thousands of steps!`),
        starter: L(py`import math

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
print(min(r), max(r))`, py`import math

def acc(x, y):
    r3 = (x*x + y*y) ** 1.5
    return -x / r3, -y / r3

def verlet_orbit(steps, dt):
    x, y, vx, vy = 1.0, 0.0, 0.0, 1.0
    radii = []
    for _ in range(steps):
        # Euler (bad!) — replace with velocity Verlet
        ax, ay = acc(x, y)
        x, y = x + vx*dt, y + vy*dt
        vx, vy = vx + ax*dt, vy + ay*dt
        radii.append(math.hypot(x, y))
    return radii

r = verlet_orbit(5000, 0.01)
print(min(r), max(r))`),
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
        hints: [L('Половин удар на скоростта → пълна стъпка на позицията → ново ускорение → втори половин удар.', 'Half-kick the velocity → full drift of the position → new acceleration → second half-kick.'), L('math.hypot(x, y) дава |r|.', 'math.hypot(x, y) gives |r|.')],
        tests: [
          { name: L('дължина', 'length'), code: py`assert len(verlet_orbit(100, 0.01)) == 100` },
          { name: L('стабилна орбита', 'stable orbit'), code: L(py`r = verlet_orbit(5000, 0.01); assert max(abs(v - 1) for v in r) < 1e-4, f'радиусът се отклонява до {max(abs(v-1) for v in r):.2e}'`, py`r = verlet_orbit(5000, 0.01); assert max(abs(v - 1) for v in r) < 1e-4, f'the radius drifts by up to {max(abs(v-1) for v in r):.2e}'`) },
          { name: L('голяма стъпка', 'large step'), code: L(py`r = verlet_orbit(2000, 0.05); assert max(r) < 1.01, 'с Верле орбитата не бива да избяга'`, py`r = verlet_orbit(2000, 0.05); assert max(r) < 1.01, 'with Verlet the orbit must not escape'`) }
        ]
      }
    }
  ]
}
