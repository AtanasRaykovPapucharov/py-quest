# 🐍 PyQuest — научи Python, като играеш / learn Python by playing

Интерфейсът и всички уроци са на **български и английски** (превключвател BG / EN горе вдясно и в Профил; изборът се помни).

Quasar (Vue 3) приложение-игра за изучаване на Python в пет свята:

| Свят | Теми | Основни източници |
|---|---|---|
| 🐍 Остров Python | променливи, оператори, цикли, низове, колекции, функции, генератори, модули и файлове, търсене и сортиране (Big O), ООП | McGrath *Python in easy steps*, Inden *Python Challenges* |
| 🏔️ Планината на числата | прости числа, рекурсия, бройни системи, производни, интеграли, вероятности, оптимизация и градиентно спускане, NumPy | Inden, McIntyre *Learn Calculus with Python*, Rayfield *Applied Math with Python* |
| ⚛️ Лабораторията | кинематика, Ойлер, Рунге–Кута 4, корени, Монте Карло, хаос (Лоренц), Фурие (DFT/FFT), орбити (Верле) | Gingrich *Computational Physics Using Python*, McIntyre |
| 📊 Градът на данните | статистика, pandas, корелация, регресия, A/B тест, k-means, SQL (sqlite3), визуализация | Tuckfield *Dive Into Data Science*, Dale *Data Visualization with Python and JavaScript*, Rayfield |
| 🤖 Кулата на AI | агентен цикъл, инструменти, памет, RAG, планиране (ReAct / plan-and-execute), тестване на агенти, k-NN, перцептрон, невронна мрежа с backpropagation | Gaurav *Building AI Agents with Python*, Tuckfield |

**42 мисии** (всяка: разширена теория с източници и линкове → пример за пускане → тест → задача с автоматични тестове → 2 упражнения ★★/★★★), **169 въпроса**, **84 упражнения**, **10 пъзела „Ловец на бъгове“** — всичко на BG и EN.

## Игрови механики
- XP и нива на играча (от 🥚 „Яйце на питон“ до 🐉 „Велик питон“)
- 1–3 ⭐ на мисия: решена задача · перфектен тест · без подсказки
- 💎 кристали — плащаш подсказки и решения; печелиш от звезди, трофеи, нива
- Светове се отключват със звезди (или „Свободен режим“ от Профил)
- Босове в края на всеки свят, ⚡ Арена (60 s блиц с комбо множител), ☀️ дневна мисия ×2 XP, 🔥 поредни дни, 🏆 28 трофея
- 🏋️ Упражнения: таб „5. Упражнения“ във всеки урок — по-трудни задачи (★★ +20 XP, ★★★ +35 XP и 💎), безплатна подсказка, решение срещу 10 💎 (тогава половин XP)
- 🔁 Повторение с интервали: всеки отговор в тестовете и Арената се записва (кутии на Лайтнер). Сгрешените въпроси излизат по-често, а в Арената има режим „Само сгрешените“; въпросът излиза от списъка след два верни отговора подред
- Прогресът се пази в `localStorage`; може да се изтегли/зареди като JSON

## Изпълнение на Python
Python 3.14 работи **изцяло в браузъра** чрез [Pyodide](https://pyodide.org) в Web Worker (`public/py-worker.mjs`):
- ядрото се хоства от самото приложение (`public/pyodide/`, копира се при `npm install`)
- `numpy`, `pandas`, `matplotlib`, `scipy`, `sympy` се свалят от CDN на Pyodide при първия `import` (нужен е интернет)
- графиките от matplotlib се показват под кода; `input()` чете от полето „Вход“
- лимит 12 s на пускане — безкраен цикъл се спира чрез рестарт на worker-а
- тестовете на задачите са `assert` фрагменти, изпълнявани след кода на ученика

## Стартиране
```bash
npm install        # инсталира и копира Pyodide в public/pyodide
npm run dev        # http://localhost:9000
npm run build      # статичен сайт в dist/spa
```
**Vercel:** `vercel.json` е включен — импортирай репото във Vercel и натисни Deploy (Node 22+).

`dist/spa` се качва на всеки статичен хостинг (GitHub Pages, Netlify, nginx…). Рутерът е в `hash` режим, така че не са нужни пренасочвания на сървъра. Не отваряй `index.html` директно от диска — трябва HTTP сървър (напр. `npx quasar serve dist/spa`).

## Структура
```
src/content/        уроци (BG+EN): python.js, math.js, physics.js, data.js, ai.js, bugs.js
src/content/extra/  допълнителните уроци от v1.3 (вмъкват се след урока в полето `after`)
src/content/practice/  упражненията ★★/★★★ по id на урока
src/i18n/           текстове на интерфейса: bg.js, en.js
src/stores/game.js  XP, звезди, кристали, трофеи, запис
src/services/       python.js (клиент към worker-а), markdown.js, fx.js (звуци, конфети), daily.js
src/components/     CodeEditor (CodeMirror 6), CodeRunner, QuizBox, MdView
src/pages/          Карта, Свят, Ниво, Арена, Бъгове, Дневна мисия, Пясъчник, Трофеи, Профил
public/py-worker.mjs  Pyodide worker
```

## Иконите (емоджи)
Приложението носи собствен цветен шрифт `src/assets/fonts/pyquest-emoji.woff2` (Noto Emoji, COLRv1, лиценз SIL OFL 1.1, ~90 KB — само използваните икони). Така иконите изглеждат еднакво и на по-стари Windows/Linux, чиито системни шрифтове нямат по-новите емоджита. Ако добавиш ново емоджи, генерирай шрифта отново с `pyftsubset` (fontTools) от `Noto-COLRv1.ttf`.

## Езици (vue-i18n)
- Текстовете на интерфейса са в `src/i18n/bg.js` и `src/i18n/en.js`; `src/boot/i18n.js` настройва vue-i18n и езика на Quasar.
- Уроците са двуезични в самите файлове: всяко поле, което се различава, е `L('български', 'English')` (`src/content/i18n.js`). Кодът, който е еднакъв и на двата езика, се пише веднъж.
- `npm run content` (пуска се автоматично преди `dev` и `build`) компилира уроците в `src/content/generated/bg.json` и `en.json`; приложението чете само тях.
- Python съобщенията (Traceback, `input()`) също следват избрания език.

## Добавяне на нова мисия
Добави обект в `levels` на съответния свят в `src/content/*.js` (текстовете — с `L(bg, en)`):
`{ id, title, emoji, xp, source, theory, example: { code }, quiz: [...], challenge: { task, starter, solution, hints, tests: [{ name, code }] } }`.
В тестовете са достъпни имената от кода на ученика, плюс `_output` (целият отпечатан текст) и `_source` (самият код).
Може и в `src/content/extra/<свят>.js` с поле `after: '<id на урока>'` — `build-content` го вмъква след него и проверява, че босът остава последен.

Упражненията са в `src/content/practice/<свят>.js`: `{ '<id на урока>': [{ stars: 2|3, title, task, hint, starter, solution, tests }] }`. Всеки урок трябва да има поне 2.
