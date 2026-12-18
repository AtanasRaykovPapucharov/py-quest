// Extra physics lessons: chaos, Fourier analysis
// Sources: McIntyre ch. 7 "Dynamical Systems and Chaos" (Lorenz Systems), ch. 9 "Decomposing Signals with Fourier Transforms";
// Gingrich ch. 4 "Fourier transforms" (DFT, FFT, aliasing, spectral leakage)
import { L, py, md } from '../i18n.js'

export default [
  {
    after: 'montecarlo',
    id: 'chaos',
    title: L('Ефектът на пеперудата', 'The butterfly effect'),
    emoji: '🦋',
    xp: 100,
    source: L('McIntyre, гл. 7 „Dynamical Systems and Chaos“ (State Spaces, Vector Fields, Lorenz Systems)', 'McIntyre, ch. 7 “Dynamical Systems and Chaos” (State Spaces, Vector Fields, Lorenz Systems)'),
    theory: L(md`
### Динамични системи
**Динамичната система** е правило, което казва как **състоянието** се променя във времето: положение и скорост на махало, популации на зайци и лисици, температура и вятър в атмосферата. Състоянието е точка в **пространството на състоянията**, а развитието ѝ във времето — **траектория** (McIntyre).
- **Непрекъснати** системи се задават с диференциални уравнения (като орбитите).
- **Дискретни** — с правило „следващо = f(текущо)“: \`xₙ₊₁ = f(xₙ)\`.

### Логистичното изображение
Простичък модел на популация (x е част от максимума, между 0 и 1):
~~~
xₙ₊₁ = r · xₙ · (1 − xₙ)
~~~
Поведението зависи изцяло от r:
- r < 3 → популацията се **успокоява** в една стойност (за r = 2 — точно 0.5);
- 3 < r < ~3.57 → **трептене** между 2, 4, 8… стойности (удвояване на периода);
- r ≳ 3.57 → **хаос**: никога не се повтаря, макар правилото да е напълно детерминирано.

### Чувствителност към началните условия
В хаотична система две почти еднакви начални точки (0.2 и 0.2000000001) след няколко десетки стъпки се развиват **напълно различно**: малката разлика расте приблизително **експоненциално**. Скоростта на растеж се мери с **експонента на Ляпунов**.

### Едуард Лоренц и пеперудата
През 60-те Лоренц симулира времето на компютър. Пускайки наново част от симулация, той въвежда началните стойности от разпечатка, закръглени до **3 знака** вместо 6 — и прогнозата бързо се отклонява напълно (McIntyre разказва историята). Неговата опростена система от три уравнения
~~~
x' = σ(y − x)     y' = x(ρ − z) − y     z' = xy − βz
~~~
(σ = 10, ρ = 28, β = 8/3) дава прочутия **атрактор на Лоренц** — форма на крила на пеперуда. Оттук и метафората: пеперуда в Бразилия може да „предизвика“ торнадо в Тексас.

### Какво следва от това
Хаос ≠ случайност: правилото е детерминирано, но **предсказуемостта е ограничена** — затова прогнозата за времето е надеждна за дни, не за месеци. Метеоролозите пускат **ансамбли** от симулации с леко различни начални условия и гледат разсейването им.

### Научи повече
- [Logistic map (Wikipedia)](https://en.wikipedia.org/wiki/Logistic_map)
- [Lorenz system (Wikipedia)](https://en.wikipedia.org/wiki/Lorenz_system)
- [Veritasium — This equation will change how you see the world](https://www.youtube.com/watch?v=ovJcsL7vyrk)
`, md`
### Dynamical systems
A **dynamical system** is a rule that says how a **state** changes over time: the position and speed of a pendulum, populations of rabbits and foxes, temperature and wind in the atmosphere. The state is a point in **state space**, and its evolution over time is a **trajectory** (McIntyre).
- **Continuous** systems are given by differential equations (like the orbits).
- **Discrete** ones by a rule “next = f(current)”: \`xₙ₊₁ = f(xₙ)\`.

### The logistic map
A tiny population model (x is a fraction of the maximum, between 0 and 1):
~~~
xₙ₊₁ = r · xₙ · (1 − xₙ)
~~~
The behaviour depends entirely on r:
- r < 3 → the population **settles** to one value (for r = 2, exactly 0.5);
- 3 < r < ~3.57 → it **oscillates** between 2, 4, 8… values (period doubling);
- r ≳ 3.57 → **chaos**: it never repeats, although the rule is completely deterministic.

### Sensitivity to initial conditions
In a chaotic system two almost identical starting points (0.2 and 0.2000000001) evolve **completely differently** after a few dozen steps: the tiny difference grows roughly **exponentially**. The growth rate is measured by the **Lyapunov exponent**.

### Edward Lorenz and the butterfly
In the 1960s Lorenz simulated the weather on a computer. Re-running part of a simulation, he typed in the starting values from a printout rounded to **3 digits** instead of 6 — and the forecast soon diverged completely (McIntyre tells the story). His simplified system of three equations
~~~
x' = σ(y − x)     y' = x(ρ − z) − y     z' = xy − βz
~~~
(σ = 10, ρ = 28, β = 8/3) produces the famous **Lorenz attractor** — shaped like a butterfly’s wings. Hence the metaphor: a butterfly in Brazil might “set off” a tornado in Texas.

### What follows
Chaos ≠ randomness: the rule is deterministic, but **predictability is limited** — which is why weather forecasts are reliable for days, not months. Meteorologists run **ensembles** of simulations with slightly different starting conditions and look at how they spread.

### Learn more
- [Logistic map (Wikipedia)](https://en.wikipedia.org/wiki/Logistic_map)
- [Lorenz system (Wikipedia)](https://en.wikipedia.org/wiki/Lorenz_system)
- [Veritasium — This equation will change how you see the world](https://www.youtube.com/watch?v=ovJcsL7vyrk)
`),
    example: {
      code: L(py`import matplotlib.pyplot as plt

def lorenz(steps=8000, dt=0.005, s=(1.0, 1.0, 1.0)):
    x, y, z = s
    xs, zs = [], []
    for _ in range(steps):
        dx = 10 * (y - x)
        dy = x * (28 - z) - y
        dz = x * y - 8 / 3 * z
        x, y, z = x + dx * dt, y + dy * dt, z + dz * dt
        xs.append(x); zs.append(z)
    return xs, zs

a = lorenz()
b = lorenz(s=(1.0, 1.0, 1.000001))      # разлика в 6-ия знак!
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 4))
ax1.plot(a[0], a[1], lw=0.4); ax1.set_title('Атракторът на Лоренц (x–z)')
ax2.plot(a[0][:6000], lw=0.8, label='старт z = 1.0')
ax2.plot(b[0][:6000], lw=0.8, label='старт z = 1.000001')
ax2.set_title('Две почти еднакви начала'); ax2.legend(fontsize=8)
fig.tight_layout(); plt.show()

x = 0.2
for n in range(8):
    print(f'r = 2: x{n} = {x:.4f}')
    x = 2 * x * (1 - x)`, py`import matplotlib.pyplot as plt

def lorenz(steps=8000, dt=0.005, s=(1.0, 1.0, 1.0)):
    x, y, z = s
    xs, zs = [], []
    for _ in range(steps):
        dx = 10 * (y - x)
        dy = x * (28 - z) - y
        dz = x * y - 8 / 3 * z
        x, y, z = x + dx * dt, y + dy * dt, z + dz * dt
        xs.append(x); zs.append(z)
    return xs, zs

a = lorenz()
b = lorenz(s=(1.0, 1.0, 1.000001))      # a difference in the 6th digit!
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 4))
ax1.plot(a[0], a[1], lw=0.4); ax1.set_title('The Lorenz attractor (x–z)')
ax2.plot(a[0][:6000], lw=0.8, label='start z = 1.0')
ax2.plot(b[0][:6000], lw=0.8, label='start z = 1.000001')
ax2.set_title('Two almost identical starts'); ax2.legend(fontsize=8)
fig.tight_layout(); plt.show()

x = 0.2
for n in range(8):
    print(f'r = 2: x{n} = {x:.4f}')
    x = 2 * x * (1 - x)`)
    },
    quiz: [
      { q: L('Хаотичната система е…', 'A chaotic system is…'), options: [L('Случайна', 'Random'), L('Детерминирана, но с ограничена предсказуемост', 'Deterministic, but with limited predictability'), L('Винаги периодична', 'Always periodic'), L('Нестабилна програма', 'A buggy program')], answer: 1, explain: L('Правилото е точно, но малките грешки растат експоненциално.', 'The rule is exact, but small errors grow exponentially.') },
      { q: L('Към какво клони логистичното изображение при r = 2?', 'What does the logistic map settle to at r = 2?'), options: ['0', '0.5', '1', L('хаос', 'chaos')], answer: 1, explain: L('Фиксираната точка е 1 − 1/r = 0.5.', 'The fixed point is 1 − 1/r = 0.5.') },
      { q: L('Какво откри Лоренц, закръглявайки до 3 знака?', 'What did Lorenz find by rounding to 3 digits?'), options: [L('Грешка в компютъра', 'A computer fault'), L('Прогнозата се отклони напълно', 'The forecast diverged completely'), L('Нищо не се промени', 'Nothing changed'), L('Симулацията ускори', 'The simulation sped up')], answer: 1, explain: L('Чувствителност към началните условия.', 'Sensitivity to initial conditions.') },
      { q: L('Защо прогнозата за времето е надеждна само за няколко дни?', 'Why are weather forecasts only reliable for a few days?'), options: [L('Няма достатъчно сателити', 'Not enough satellites'), L('Атмосферата е хаотична система', 'The atmosphere is a chaotic system'), L('Компютрите са бавни', 'Computers are slow'), L('Законите на физиката не важат', 'Physics does not apply')], answer: 1, explain: L('Неизбежните неточности в измерванията растат.', 'Unavoidable measurement errors grow.') }
    ],
    challenge: {
      task: L(md`Напиши:
1. \`logistic_orbit(r, x0, n)\` — връща списък с **n** стойности \`[x0, x1, …]\` на логистичното изображение.
2. \`divergence_step(r, x0, eps, tol)\` — пуска две траектории от \`x0\` и \`x0 + eps\` и връща **първата стъпка** n, в която \`|xₙ − yₙ| > tol\` (или \`-1\`, ако не се разделят за 1000 стъпки).

При r = 3.9 и eps = 1e-10 разделянето става за по-малко от 100 стъпки; при r = 2 — никога.`, md`Write:
1. \`logistic_orbit(r, x0, n)\` — returns a list of **n** values \`[x0, x1, …]\` of the logistic map.
2. \`divergence_step(r, x0, eps, tol)\` — runs two trajectories from \`x0\` and \`x0 + eps\` and returns the **first step** n at which \`|xₙ − yₙ| > tol\` (or \`-1\` if they don’t separate within 1000 steps).

At r = 3.9 and eps = 1e-10 they separate in fewer than 100 steps; at r = 2 — never.`),
      starter: py`def logistic_orbit(r, x0, n):
    return []

def divergence_step(r, x0, eps, tol):
    return -1

print(logistic_orbit(2, 0.2, 6))
print(divergence_step(3.9, 0.2, 1e-10, 0.1))`,
      solution: py`def logistic_orbit(r, x0, n):
    out, x = [], x0
    for _ in range(n):
        out.append(x)
        x = r * x * (1 - x)
    return out

def divergence_step(r, x0, eps, tol):
    x, y = x0, x0 + eps
    for n in range(1000):
        if abs(x - y) > tol:
            return n
        x = r * x * (1 - x)
        y = r * y * (1 - y)
    return -1

print(logistic_orbit(2, 0.2, 6))
print(divergence_step(3.9, 0.2, 1e-10, 0.1))`,
      hints: [L('Преди да обновиш x, добави текущото в списъка.', 'Append the current x before updating it.'), L('В divergence_step проверявай разликата преди всяка стъпка: n = 0, 1, 2…', 'In divergence_step check the difference before each step: n = 0, 1, 2…')],
      tests: [
        { name: L('дължина и старт', 'length and start'), code: py`o = logistic_orbit(3.2, 0.3, 10); assert len(o) == 10 and o[0] == 0.3 and abs(o[1] - 3.2 * 0.3 * 0.7) < 1e-12` },
        { name: 'r = 2 → 0.5', code: py`assert abs(logistic_orbit(2, 0.2, 60)[-1] - 0.5) < 1e-9` },
        { name: L('хаос при 3.9', 'chaos at 3.9'), code: py`n = divergence_step(3.9, 0.2, 1e-10, 0.1); assert 10 < n < 100, n` },
        { name: L('стабилно при 2', 'stable at 2'), code: py`assert divergence_step(2, 0.2, 1e-10, 0.1) == -1` }
      ]
    }
  },
  {
    after: 'chaos',
    id: 'fourier',
    title: L('Музиката на вълните (Фурие)', 'The music of waves (Fourier)'),
    emoji: '🎵',
    xp: 110,
    source: L('McIntyre, гл. 9 „Decomposing Signals with Fourier Transforms“; Gingrich, гл. 4 „Fourier transforms“ (§4.1 DFT, §4.2 FFT, §4.3 Aliasing, Spectral leakage)', 'McIntyre, ch. 9 “Decomposing Signals with Fourier Transforms”; Gingrich, ch. 4 “Fourier transforms” (§4.1 DFT, §4.2 FFT, §4.3 Aliasing, Spectral leakage)'),
    theory: L(md`
Жозеф Фурие (1822) твърди нещо смело: **всеки** периодичен сигнал — звук на цигулка, пулс, температура през годината — може да се представи като **сбор от синусоиди** с различни честоти и амплитуди. **Трансформацията на Фурие** намира кои честоти има в сигнала и колко силни са — от „времето“ преминава в „честотите“ (**спектър**).

### Дискретна трансформация на Фурие (DFT)
Компютърът работи с N **проби** x₀ … x_{N−1}, взети през равни интервали (честота на дискретизация fₛ проби/секунда). DFT дава N комплексни числа:
~~~
X_k = Σₙ xₙ · e^(−2πi·k·n/N)        k = 0 … N−1
~~~
- \`|X_k|\` — **силата** на честота k·fₛ/N (в херци);
- ъгълът на X_k — **фазата** (отместването) ѝ;
- X₀ е сборът на сигнала (постоянната съставка).

### Защо работи
\`e^(iθ) = cos θ + i·sin θ\` (формулата на Ойлер — McIntyre ѝ посвещава цял раздел). Сумата **сравнява** сигнала със синусоида с честота k — когато в сигнала има такава, произведенията се събират; когато няма — взаимно се унищожават. Това е скаларно произведение във „функционално пространство“.

### Важни правила
- **Найкуист**: можеш да видиш честоти само до \`fₛ / 2\`. По-високите се „маскират“ като по-ниски — **aliasing** (Gingrich, §4.3.1). Затова аудио CD е 44 100 Hz: човешкото ухо чува до ~20 000 Hz.
- При реален сигнал спектърът е **симетричен**: X_{N−k} е огледален на X_k, затова гледаме само k ≤ N/2.
- Ако сигналът не съдържа цял брой периоди, енергията се „разлива“ в съседни честоти — **спектрално изтичане** (spectral leakage).

### FFT — бързата трансформация
Директната DFT прави O(N²) операции. **FFT** (Кули–Тюки, 1965; идеята е позната още на Гаус) използва симетриите и „разделяй и владей“ и стига до **O(N log N)** — за милион проби разликата е хиляди пъти. В NumPy: \`np.fft.rfft\`. FFT е един от най-важните алгоритми на XX век: MP3, JPEG, Wi-Fi, ЯМР, разпознаване на реч.

### Научи повече
- [3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)
- [numpy.fft](https://numpy.org/doc/stable/reference/routines.fft.html)
- [Nyquist–Shannon sampling theorem (Wikipedia)](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem)
`, md`
Joseph Fourier (1822) made a bold claim: **any** periodic signal — the sound of a violin, a heartbeat, temperature over a year — can be written as a **sum of sine waves** of different frequencies and amplitudes. The **Fourier transform** finds which frequencies a signal contains and how strong they are — it moves from “time” to “frequency” (the **spectrum**).

### The discrete Fourier transform (DFT)
A computer works with N **samples** x₀ … x_{N−1}, taken at equal intervals (sampling rate fₛ samples per second). The DFT gives N complex numbers:
~~~
X_k = Σₙ xₙ · e^(−2πi·k·n/N)        k = 0 … N−1
~~~
- \`|X_k|\` — the **strength** of frequency k·fₛ/N (in hertz);
- the angle of X_k — its **phase** (shift);
- X₀ is the sum of the signal (the constant component).

### Why it works
\`e^(iθ) = cos θ + i·sin θ\` (Euler’s formula — McIntyre gives it a whole section). The sum **compares** the signal with a sine wave of frequency k — when the signal contains it, the products add up; when it doesn’t, they cancel out. It is a dot product in a “function space”.

### Important rules
- **Nyquist**: you can only see frequencies up to \`fₛ / 2\`. Higher ones masquerade as lower ones — **aliasing** (Gingrich, §4.3.1). That’s why audio CDs use 44,100 Hz: human hearing reaches ~20,000 Hz.
- For a real signal the spectrum is **symmetric**: X_{N−k} mirrors X_k, so we only look at k ≤ N/2.
- If the signal does not contain a whole number of periods, energy “leaks” into neighbouring frequencies — **spectral leakage**.

### FFT — the fast transform
A direct DFT takes O(N²) operations. The **FFT** (Cooley–Tukey, 1965; the idea was already known to Gauss) exploits symmetries and divide-and-conquer to reach **O(N log N)** — for a million samples that is thousands of times faster. In NumPy: \`np.fft.rfft\`. The FFT is one of the most important algorithms of the 20th century: MP3, JPEG, Wi-Fi, MRI, speech recognition.

### Learn more
- [3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)
- [numpy.fft](https://numpy.org/doc/stable/reference/routines.fft.html)
- [Nyquist–Shannon sampling theorem (Wikipedia)](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem)
`),
    example: {
      code: L(py`import numpy as np
import matplotlib.pyplot as plt

fs = 1000                       # проби в секунда
t = np.arange(0, 1, 1 / fs)
signal = 1.0 * np.sin(2 * np.pi * 50 * t) + 0.5 * np.sin(2 * np.pi * 120 * t)
noisy = signal + 0.8 * np.random.default_rng(0).normal(size=t.size)

spectrum = np.abs(np.fft.rfft(noisy)) / (t.size / 2)
freqs = np.fft.rfftfreq(t.size, 1 / fs)

fig, (a1, a2) = plt.subplots(2, 1, figsize=(7, 5))
a1.plot(t[:200], noisy[:200]); a1.set_title('Шумен сигнал (време)')
a2.plot(freqs, spectrum); a2.set_xlim(0, 200); a2.set_title('Спектър: ясни пикове при 50 и 120 Hz')
a2.set_xlabel('Hz'); fig.tight_layout(); plt.show()
print('Най-силни честоти:', sorted(freqs[np.argsort(spectrum)[-2:]]))`, py`import numpy as np
import matplotlib.pyplot as plt

fs = 1000                       # samples per second
t = np.arange(0, 1, 1 / fs)
signal = 1.0 * np.sin(2 * np.pi * 50 * t) + 0.5 * np.sin(2 * np.pi * 120 * t)
noisy = signal + 0.8 * np.random.default_rng(0).normal(size=t.size)

spectrum = np.abs(np.fft.rfft(noisy)) / (t.size / 2)
freqs = np.fft.rfftfreq(t.size, 1 / fs)

fig, (a1, a2) = plt.subplots(2, 1, figsize=(7, 5))
a1.plot(t[:200], noisy[:200]); a1.set_title('A noisy signal (time)')
a2.plot(freqs, spectrum); a2.set_xlim(0, 200); a2.set_title('Spectrum: clear peaks at 50 and 120 Hz')
a2.set_xlabel('Hz'); fig.tight_layout(); plt.show()
print('Strongest frequencies:', sorted(freqs[np.argsort(spectrum)[-2:]]))`)
    },
    quiz: [
      { q: L('Какво показва трансформацията на Фурие?', 'What does the Fourier transform show?'), options: [L('Средната стойност', 'The average'), L('Кои честоти има в сигнала и колко са силни', 'Which frequencies a signal contains and how strong'), L('Максимума', 'The maximum'), L('Шума', 'The noise')], answer: 1, explain: L('Преход от време към честоти (спектър).', 'From time to frequencies (the spectrum).') },
      { q: L('Каква е най-високата честота, видима при 1000 проби/s?', 'What is the highest frequency visible at 1000 samples/s?'), options: ['100 Hz', '500 Hz', '1000 Hz', '2000 Hz'], answer: 1, explain: L('Границата на Найкуист: fₛ / 2.', 'The Nyquist limit: fₛ / 2.') },
      { q: L('Каква е сложността на FFT?', 'What is the complexity of the FFT?'), options: ['O(N)', 'O(N log N)', 'O(N²)', 'O(2ᴺ)'], answer: 1, explain: L('Директната DFT е O(N²).', 'A direct DFT is O(N²).') },
      { q: L('Какво е aliasing?', 'What is aliasing?'), options: [L('Висока честота се вижда като по-ниска при твърде рядка дискретизация', 'A high frequency appears as a lower one when sampling is too sparse'), L('Шум в сигнала', 'Noise in the signal'), L('Грешка в Python', 'A Python error'), L('Синоним на FFT', 'A synonym for FFT')], answer: 0, explain: L('Затова се дискретизира поне два пъти по-често от най-високата честота.', 'That’s why you sample at least twice the highest frequency.') }
    ],
    challenge: {
      task: L(md`Без NumPy, с \`cmath\`:
1. \`dft_magnitudes(x)\` — връща списък с \`|X_k|\` за k = 0 … N−1 по формулата на DFT.
2. \`dominant_frequency(x, fs)\` — връща честотата (в Hz) на най-силния пик за k от 1 до N/2 включително: \`k · fs / N\`.

Синус от 5 Hz, дискретизиран с 64 проби/s за 1 s, трябва да даде \`5.0\`.`, md`Without NumPy, using \`cmath\`:
1. \`dft_magnitudes(x)\` — returns a list of \`|X_k|\` for k = 0 … N−1 using the DFT formula.
2. \`dominant_frequency(x, fs)\` — returns the frequency (in Hz) of the strongest peak for k from 1 to N/2 inclusive: \`k · fs / N\`.

A 5 Hz sine sampled at 64 samples/s for 1 s must give \`5.0\`.`),
      starter: py`import cmath, math

def dft_magnitudes(x):
    N = len(x)
    return [0.0] * N

def dominant_frequency(x, fs):
    return 0.0

fs = 64
sig = [math.sin(2 * math.pi * 5 * n / fs) for n in range(fs)]
print(dominant_frequency(sig, fs))`,
      solution: py`import cmath, math

def dft_magnitudes(x):
    N = len(x)
    out = []
    for k in range(N):
        s = sum(x[n] * cmath.exp(-2j * math.pi * k * n / N) for n in range(N))
        out.append(abs(s))
    return out

def dominant_frequency(x, fs):
    N = len(x)
    mags = dft_magnitudes(x)
    k = max(range(1, N // 2 + 1), key=lambda i: mags[i])
    return k * fs / N

fs = 64
sig = [math.sin(2 * math.pi * 5 * n / fs) for n in range(fs)]
print(dominant_frequency(sig, fs))`,
      hints: ['cmath.exp(-2j * math.pi * k * n / N)', L('max(range(1, N // 2 + 1), key=lambda k: mags[k]) намира най-силния пик.', 'max(range(1, N // 2 + 1), key=lambda k: mags[k]) finds the strongest peak.')],
      tests: [
        { name: L('5 Hz синус', '5 Hz sine'), code: py`fs = 64; s = [math.sin(2 * math.pi * 5 * n / fs) for n in range(fs)]; assert abs(dominant_frequency(s, fs) - 5) < 1e-9` },
        { name: L('по-силният от два', 'the stronger of two'), code: py`fs = 128; s = [0.3 * math.sin(2 * math.pi * 10 * n / fs) + math.cos(2 * math.pi * 30 * n / fs) for n in range(fs)]; assert abs(dominant_frequency(s, fs) - 30) < 1e-9` },
        { name: 'X₀ = Σx', code: py`m = dft_magnitudes([1, 2, 3, 4]); assert abs(m[0] - 10) < 1e-9 and len(m) == 4` },
        { name: L('синус → пик N/2', 'sine → peak N/2'), code: py`m = dft_magnitudes([math.sin(2 * math.pi * 3 * n / 16) for n in range(16)]); assert abs(m[3] - 8) < 1e-9 and abs(m[13] - 8) < 1e-9` }
      ]
    }
  }
]
