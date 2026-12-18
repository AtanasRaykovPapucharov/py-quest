<template>
  <q-page class="page-wrap">
    <div class="row items-end q-mb-md q-col-gutter-md">
      <div class="col-12 col-md">
        <h1 class="world-h1">🧪 Пясъчник</h1>
        <div class="text-grey-5">Свободна зона: пиши каквото искаш. Работят <code>numpy</code>, <code>pandas</code>, <code>matplotlib</code>, <code>sympy</code>, <code>scipy</code> (зареждат се при първия <code>import</code>).</div>
      </div>
      <div class="col-12 col-md-4">
        <q-select v-model="pick" :options="examples" option-label="label" filled dense dark label="Зареди пример" emit-value map-options @update:model-value="load" />
      </div>
    </div>
    <div class="panel-card">
      <CodeRunner ref="runner" :initial="initial" draft-key="playground" min-height="360px" where="playground" />
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import CodeRunner from '@/components/CodeRunner.vue'

const py = String.raw
const examples = [
  {
    label: '🎲 Лото числа (McGrath)',
    value: py`from random import sample
nums = sorted(sample(range(1, 50), 6))
print('Твоите щастливи числа:', nums)`
  },
  {
    label: '📈 Графика на функции',
    value: py`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-2 * np.pi, 2 * np.pi, 400)
plt.plot(x, np.sin(x), label='sin x')
plt.plot(x, np.cos(x), label='cos x')
plt.plot(x, np.sin(x) * np.exp(-x**2 / 20), label='затихващ')
plt.legend(); plt.grid(alpha=.3); plt.title('Тригонометрия')
plt.show()`
  },
  {
    label: '∫ Символна математика (SymPy)',
    value: py`import sympy as sp

x = sp.symbols('x')
f = sp.sin(x) * sp.exp(x)
print('f(x)   =', f)
print("f'(x)  =", sp.diff(f, x))
print('∫f dx  =', sp.integrate(f, x))
print('lim sin(x)/x при x→0 =', sp.limit(sp.sin(x) / x, x, 0))
print('Корени на x²-5x+6:', sp.solve(x**2 - 5*x + 6, x))`
  },
  {
    label: '🌀 Хаос: логистично изображение',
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
plt.title('Бифуркационна диаграма'); plt.xlabel('r')
plt.show()`
  },
  {
    label: '🐼 pandas: описателна статистика',
    value: py`import pandas as pd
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
print('\nКорелация стаж–заплата:', round(df['стаж'].corr(df['заплата']), 3))`
  },
  {
    label: '⌨️ Игра „Познай числото“ (с вход)',
    value: py`import random
secret = random.randint(1, 20)
print('Намислих число от 1 до 20. Отговорите пиши в полето „Вход“, по един на ред.')
for attempt in range(1, 6):
    guess = int(input(f'Опит {attempt}: '))
    if guess == secret:
        print('🎉 Позна!')
        break
    print('По-голямо е' if guess < secret else 'По-малко е')
else:
    print('Числото беше', secret)`
  }
]

const pick = ref(null)
const initial = ref(examples[0].value)
const runner = ref(null)

function load (code) {
  runner.value?.setCode(code)
}
</script>
