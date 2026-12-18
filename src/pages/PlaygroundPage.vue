<template>
  <q-page class="page-wrap">
    <div class="row items-end q-mb-md q-col-gutter-md">
      <div class="col-12 col-md">
        <h1 class="world-h1">{{ t('playground.title') }}</h1>
        <div class="text-grey-5">{{ t('playground.intro') }}</div>
      </div>
      <div class="col-12 col-md-4">
        <q-select v-model="pick" :options="examples" option-label="label" filled dense dark :label="t('playground.load')" emit-value map-options @update:model-value="load" />
      </div>
    </div>
    <div class="panel-card">
      <CodeRunner ref="runner" :initial="examples[0].value" draft-key="playground" min-height="360px" where="playground" />
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CodeRunner from '@/components/CodeRunner.vue'
import { localize, L, py } from '@/content/i18n'

const { t, locale } = useI18n()

const EXAMPLES = [
  {
    label: L('🎲 Лото числа (McGrath)', '🎲 Lottery numbers (McGrath)'),
    value: L(py`from random import sample
nums = sorted(sample(range(1, 50), 6))
print('Твоите щастливи числа:', nums)`, py`from random import sample
nums = sorted(sample(range(1, 50), 6))
print('Your lucky numbers:', nums)`)
  },
  {
    label: L('📈 Графика на функции', '📈 Plotting functions'),
    value: py`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-2 * np.pi, 2 * np.pi, 400)
plt.plot(x, np.sin(x), label='sin x')
plt.plot(x, np.cos(x), label='cos x')
plt.plot(x, np.sin(x) * np.exp(-x**2 / 20), label='sin x · e^(-x²/20)')
plt.legend(); plt.grid(alpha=.3); plt.title('Trigonometry')
plt.show()`
  },
  {
    label: L('∫ Символна математика (SymPy)', '∫ Symbolic maths (SymPy)'),
    value: py`import sympy as sp

x = sp.symbols('x')
f = sp.sin(x) * sp.exp(x)
print('f(x)   =', f)
print("f'(x)  =", sp.diff(f, x))
print('∫f dx  =', sp.integrate(f, x))
print('lim sin(x)/x, x→0 =', sp.limit(sp.sin(x) / x, x, 0))
print('roots of x²-5x+6:', sp.solve(x**2 - 5*x + 6, x))`
  },
  {
    label: L('🌀 Хаос: логистично изображение', '🌀 Chaos: the logistic map'),
    value: py`import numpy as np
import matplotlib.pyplot as plt

rs, xs = [], []
for r in np.linspace(2.5, 4.0, 1200):
    x = 0.5
    for _ in range(300):
        x = r * x * (1 - x)
    for _ in range(80):
        x = r * x * (1 - x)
        rs.append(r); xs.append(x)
plt.figure(figsize=(8, 5))
plt.plot(rs, xs, ',k', alpha=0.25)
plt.title('Bifurcation diagram'); plt.xlabel('r')
plt.show()`
  },
  {
    label: L('🐼 pandas: описателна статистика', '🐼 pandas: descriptive statistics'),
    value: L(py`import pandas as pd
import numpy as np

rng = np.random.default_rng(1)
df = pd.DataFrame({
    'отдел': rng.choice(['IT', 'Продажби', 'HR'], 200),
    'заплата': rng.normal(2500, 600, 200).round(),
    'стаж': rng.integers(0, 20, 200)
})
print(df.describe().round(1))
print()
print(df.groupby('отдел')['заплата'].agg(['mean', 'median', 'count']).round(0))
print('\nКорелация стаж–заплата:', round(df['стаж'].corr(df['заплата']), 3))`, py`import pandas as pd
import numpy as np

rng = np.random.default_rng(1)
df = pd.DataFrame({
    'team': rng.choice(['IT', 'Sales', 'HR'], 200),
    'salary': rng.normal(2500, 600, 200).round(),
    'years': rng.integers(0, 20, 200)
})
print(df.describe().round(1))
print()
print(df.groupby('team')['salary'].agg(['mean', 'median', 'count']).round(0))
print('\nCorrelation years–salary:', round(df['years'].corr(df['salary']), 3))`)
  },
  {
    label: L('⌨️ Игра „Познай числото“ (с вход)', '⌨️ “Guess the number” game (with input)'),
    value: L(py`import random
secret = random.randint(1, 20)
print('Намислих число от 1 до 20. Отговорите пиши в полето „Вход“, по един на ред.')
for attempt in range(1, 6):
    guess = int(input(f'Опит {attempt}: '))
    if guess == secret:
        print('🎉 Позна!')
        break
    print('По-голямо е' if guess < secret else 'По-малко е')
else:
    print('Числото беше', secret)`, py`import random
secret = random.randint(1, 20)
print('I am thinking of a number from 1 to 20. Type your guesses in the “Input” box, one per line.')
for attempt in range(1, 6):
    guess = int(input(f'Guess {attempt}: '))
    if guess == secret:
        print('🎉 You got it!')
        break
    print('Higher' if guess < secret else 'Lower')
else:
    print('The number was', secret)`)
  }
]

const examples = computed(() => localize(EXAMPLES, locale.value))
const pick = ref(null)
const runner = ref(null)

function load (code) {
  runner.value?.setCode(code)
}
</script>
