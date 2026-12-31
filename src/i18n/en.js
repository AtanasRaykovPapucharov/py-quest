export default {
  app: { tagline: 'Learn Python by playing.', description: 'PyQuest — a game for learning Python: logic, programming, maths, physics, data analysis and AI. Real Python in your browser.', loading: 'Loading…', slow: 'Taking longer than usual…', retry: 'Try again' },
  lang: { bg: 'Български', en: 'English', switch: 'Language' },
  nav: {
    map: 'Adventure map', daily: 'Daily quest', dailyCaption: '×2 XP', arena: 'Arena', arenaCaption: 'Best: {n}',
    bugs: 'Bug hunt', playground: 'Playground', trophies: 'Trophies', trophiesCaption: '{n} unlocked',
    profile: 'Profile & settings', worlds: 'Worlds', levelsOf: '{done} / {total} levels', menu: 'Menu'
  },
  header: { streak: 'Day streak: {n}', stars: 'Stars', gems: 'Gems — spend them on hints', level: 'Level {n}' },
  py: {
    label: 'Python', idle: 'idle', loading: 'loading…', ready: 'ready ({v})', running: 'running…', error: 'error',
    loadingMsg: 'Loading Python…', loadFailed: 'Python failed to load: {msg}', envError: 'Python environment error: {msg}',
    timeout: 'The code ran for more than {s} s and was stopped. Check for an infinite loop (a while whose condition never changes).',
    stopped: 'Stopped by you.', unknown: 'unknown'
  },
  runner: {
    runCheck: 'Run & check', run: 'Run', loadingPy: 'Loading Python…', running: 'Running…', stop: 'Stop',
    reset: 'Reset', resetTip: 'Restore the starting code', input: 'Input', inputTip: 'Text that input() will read — one line per call',
    inputLabel: 'Input for input() — each line is one answer', shortcut: 'Ctrl + Enter = run',
    firstLoad: '⏳ The first run downloads Python into your browser (~12 MB). After that it is instant.',
    output: 'Output', tests: 'Tests: {passed} / {total}', plotAlt: 'Plot from Python'
  },
  errors: {
    NameError: 'Python does not know this name. Check for a typo, or whether the variable is created before you use it.',
    SyntaxError: 'Syntax error — a missing bracket, quote or colon? Look at the line in the message.',
    IndentationError: 'An indentation problem. Blocks after “:” must be indented equally (4 spaces).',
    TypeError: 'An operation on the wrong type — for example adding a string and a number. Use int(), float() or str().',
    ZeroDivisionError: 'Division by zero! Check the denominator.',
    IndexError: 'The index is outside the list. Remember: indexes start at 0, the last is len - 1.',
    KeyError: 'There is no such key in the dict. Try d.get(key, default).',
    ValueError: 'The function got a value of the right type but an unsuitable one (e.g. int("abc")).',
    AttributeError: 'The object has no such method or attribute. Check the name.',
    RecursionError: 'Recursion too deep — is a base case missing?',
    EOFError: 'The program is waiting for input(). Open “Input” and type the answers — one per line.',
    ModuleNotFoundError: 'Module not available. Packages like numpy, pandas and matplotlib are downloaded on the first import — check your connection. Modules like tkinter and flask do not work in the browser.',
    TimeoutError: 'Looks like an infinite loop — make sure the while condition changes.',
    UnboundLocalError: 'You assign to a variable inside a function before it exists locally. If it is global, use global.'
  },
  quiz: {
    progress: 'Question {n} of {total}', correct: '✅ Correct!', wrong: '❌ Not quite.', next: 'Next question', result: 'Result',
    score: '{n} / {total} correct', perfect: 'Perfect! That’s a star.', again: 'You can try again for a full score.', retry: 'Try again',
    letters: 'ABCD'
  },
  home: {
    welcome: 'Welcome, {name}', title: 'Learn Python by playing.',
    sub: 'Six worlds, {n} missions and real Python in your browser. Write code, beat bosses, collect stars and unlock new territory — from your first print() to your own AI agent.',
    continue: 'Continue', start: 'Start the adventure', arena: 'Arena', next: 'Next: {world} → {level}',
    toLevel: 'XP to level {n}', missions: 'missions', stars: 'stars', trophies: 'trophies',
    daily: 'Daily quest: {title}', dailyDone: 'Done for today. Come back tomorrow for a new one!', dailyTodo: 'Double XP and +10 💎 — today only.',
    worlds: 'Worlds', worldMissions: '{done} / {total} missions', needStars: '🔒 Needs {need} ⭐ (you have {have})',
    basedOn: '📚 The lessons are based on'
  },
  world: {
    back: 'Back', missionsOf: '{done} of {total} missions', locked: '🔒 This world unlocks at {need} ⭐. You have {have}.',
    freeHint: 'Or turn on “Free mode” in your Profile.', boss: 'BOSS · ', youAreHere: 'You are here', sources: '📚 Sources for this world'
  },
  level: {
    toMap: 'Back to the map', mission: 'Mission {n}/{total}', locked: '🔒 Finish the previous mission first.',
    tabTheory: '1. Theory', tabExample: '2. Example', tabQuiz: '3. Quiz {n}/{total}', tabMission: '4. Mission', tabBoss: '4. Boss',
    sourceNote: '📖 Based on: {src}', understood: 'Got it — on to the example',
    exampleIntro: 'Run the example, then change it and see what happens. Experimenting is the fastest way to learn.',
    toQuiz: 'On to the quiz', toBoss: 'Face the boss!', toMission: 'On to the mission', bossBanner: '🔥 BOSS FIGHT · +{xp} XP',
    hint: 'Hint ({cost} 💎)', solution: 'Show solution ({cost} 💎)', hintNote: 'Hints cost you the “no help” star.',
    noGems: 'Not enough 💎. Earn more from missions, quizzes and trophies.', noGemsShort: 'Not enough 💎.',
    sureTitle: 'Are you sure?', sureMsg: 'The solution costs {cost} 💎 and this mission will not give the “no help” star. Have you tried everything?',
    tryMore: 'I’ll keep trying', show: 'Show it', solutionShown: 'The solution is in the editor. Read it line by line and run it!',
    allPass: 'All tests pass! 🎯', bossDown: 'The boss is defeated!', missionDone: 'Mission complete!',
    starSolved: 'Task solved', starQuiz: 'Every quiz answer correct', starNoHelp: 'No hints',
    noTheory: '⚠️ The theory text did not load. Reload with Ctrl+Shift+R; if that does not help, send a screenshot of the console (F12).',
    stay: 'Stay and improve', nextMission: 'Next mission',
    tabPractice: '5. Practice {n}/{total}', toPractice: 'On to practice', practiceLevel: 'Difficulty {n} of 3',
    practiceIntro: 'Extra training tasks — harder than the mission. You don’t need them to move on, but they give XP: ★★ +20, ★★★ +35 (and 💎). Hints are free.',
    practiceSolved: 'Solved', practiceHint: 'Hint', practiceAll: 'Every practice task in this lesson is solved! 💪',
    practiceSureMsg: 'The solution costs {cost} 💎 and the task will give only half the XP. Have you tried everything?'
  },
  arena: {
    title: 'Arena', intro: '60 seconds. As many right answers as you can. Every 3 in a row raise the multiplier 🔥. A wrong answer resets the streak and costs 3 seconds.',
    from: 'Questions from:', all: '🌍 All', start: 'Start!', best: 'best', bestCombo: 'longest streak', streak: 'streak {n}',
    points: '{n} points', record: 'New record!', summary: '{right} right · {wrong} wrong · longest streak {combo}',
    learn: '📝 Learn from your mistakes', again: 'Once more', settings: 'Settings',
    mistakes: '🔁 Mistakes only', noMistakes: 'Questions you miss in quizzes and the Arena are kept here for review.',
    repeatNote: 'Missed questions come up more often in every mode until you answer them right twice.'
  },
  bugs: { title: '🐞 Bug hunt', intro: 'Every programmer spends a lot of time hunting bugs. Train your eye!', hint: 'Hint', showFix: 'Show the fix' },
  daily: { eyebrow: 'Daily quest · {date}', from: 'from {world} · reward {xp} XP and 10 💎', done: 'DONE ✓', recall: 'Refresh the theory' },
  playground: {
    title: '🧪 Playground', intro: 'A free zone: write anything you like. numpy, pandas, matplotlib, sympy and scipy work (they load on the first import).',
    load: 'Load an example'
  },
  trophies: { title: '🏆 Trophies', intro: '{n} of {total} unlocked. Each trophy is worth +5 💎.' },
  profile: {
    title: '⚙️ Profile', name: 'Hero name', avatar: 'Avatar', stats: 'Statistics', xpTotal: 'total XP', level: 'level', missions: 'missions', practice: 'practice tasks',
    runs: 'code runs', errors: 'errors (and lessons)', streak: 'day streak', settings: 'Settings', sound: 'Sound effects',
    free: 'Free mode — unlock every world and level', freeHint: 'For teachers and advanced learners who want to jump straight to AI or physics.',
    progress: 'Progress', progressHint: 'Progress is stored only in this browser. Download a file to move it to another device.',
    export: 'Download progress', import: 'Load progress', reset: 'Start over', imported: 'Progress loaded!', invalid: 'The file is not valid.',
    resetTitle: 'Delete progress', resetMsg: 'All XP, stars, trophies and drafts will be deleted. This cannot be undone.',
    cancel: 'Cancel', delete: 'Delete', defaultName: 'Pythonling', language: 'Language of the interface and lessons'
  },
  game: {
    xp: '+{n} XP', newLevel: 'LEVEL {n}! {icon} {title} · +10 💎', achievement: 'Achievement: {icon} {title}',
    reason: { theory: 'theory', example: 'example', quiz: 'quiz', mission: 'mission', boss: 'boss defeated!', bug: 'bug fixed', arena: 'arena', daily: 'daily quest ×2', practice: 'practice' }
  },
  ranks: { r1: 'Python egg', r2: 'Pythonling', r3: 'Script scribe', r4: 'Loop lord', r5: 'Function fixer', r6: 'Algorithmist', r7: 'Data scientist', r8: 'Universe simulator', r9: 'AI architect', r10: 'Grand Python' },
  labs: {
    nav: 'Labs', navCaption: '{n} interactive', pageTitle: 'Labs',
    pageSub: 'Interactive 2D and 3D models for the lessons: touch, drag, play. Each lab also appears in its lesson’s theory.',
    openLesson: 'Open lesson', all: 'All', section: 'Try it yourself',
    lock: 'Lock (to scroll)', unlock: 'Unlock to interact', failed: 'The lab failed to load. Check your connection.',
    play: 'Play / pause', step: 'Step', reset: 'Restart', random: 'Random data', clear: 'Clear',
    kinds: { '2d': '2D', '3d': '3D', drag: 'drag' },
    'logic-gates': { title: 'Live logic gates', hint: 'Click switches A and B and change the gate — watch the lamp and the table row.' },
    bits: { title: 'Bit workshop', hint: 'Click the bits of a and b and pick an operation: AND, OR, XOR, NOT or a shift.' },
    adder: { title: 'Ripple-carry adder', hint: 'Click the bits of both numbers (the least significant is on the right) and run the addition.', run: 'Add', note: 'Each full adder (FA) adds two bits and the carry from its right; the carry “ripples” to the left.' },
    sorting: {
      title: 'Sorting race', hint: 'Pick an algorithm and press play — the yellow bars are being compared right now.',
      bubble: 'Bubble', insertion: 'Insertion', merge: 'Merge', quick: 'Quick',
      bubbleO: 'O(n²)', insertionO: 'O(n²), fast on nearly sorted data', mergeO: 'O(n log n) always', quickO: 'O(n log n) on average, O(n²) worst case',
      stats: 'Comparisons: {cmp} · writes: {sw}', done: 'sorted'
    },
    hanoi: { title: 'Towers of Hanoi', hint: 'Drag the top disk onto another peg. Never a bigger one on a smaller one!', solve: 'Solve recursively', disks: 'Disks: {n}', moves: 'Moves: {m} (minimum 2ⁿ − 1 = {min})', won: 'Well done!', illegal: 'A bigger disk can’t go on a smaller one.' },
    tangent: { title: 'The tangent line', hint: 'Drag the yellow point. Shrink h and watch the secant (orange) approach the tangent (green).', secant: 'secant slope' },
    riemann: { title: 'Riemann sums', hint: 'Increase the number of rectangles n — their total approaches the integral.', left: 'left', mid: 'middle', right: 'right', trap: 'trapezoids', exact: 'exact', error: 'error' },
    galton: { title: 'Galton board', hint: 'Each ball bounces left or right on every row — and a bell curve appears.', count: 'Balls: {n}', note: 'The yellow line is the binomial distribution B({rows}, p).' },
    descent3d: { title: 'Gradient descent in 3D', hint: 'Drag to rotate. Drop the ball and change the learning rate α.', bowl: 'bowl', valleys: 'valleys', drop: 'Drop a ball', read: 'Steps: {steps} · f = {f}', diverged: 'α is too large — the ball flew off!' },
    matrix2d: { title: 'A matrix is a transformation', hint: 'Drag the tips of î (blue) and ĵ (red). The yellow square shows the determinant.', identity: 'identity', rotate: 'rotate 90°', shear: 'shear', scale: 'scale', flip: 'mirror', squash: 'squash', det: 'the area of the square (negative = flipped orientation)' },
    projectile: { title: 'Launch', hint: 'Drag the green arrow (speed and angle) and let go. Turn on air resistance.', fire: 'Fire!', air: 'Air', read: 'v₀ = {v} m/s, angle {a}°', range: 'range {r} m' },
    lorenz3d: { title: 'The Lorenz attractor', hint: 'Two trajectories that start 0.000001 apart. Drag to rotate.', read: 'Distance between them: {d} · t = {t}' },
    fourier: {
      title: 'Fourier: circles on circles', hint: 'Each circle is one sine wave. Add more terms and watch the wave take shape.',
      square: 'square', saw: 'sawtooth', triangle: 'triangle', terms: 'Terms: {n}',
      squareFormula: 'Square wave = (4/π)·(sin x + sin 3x/3 + sin 5x/5 + …)',
      sawFormula: 'Sawtooth = (2/π)·(sin x − sin 2x/2 + sin 3x/3 − …)',
      triangleFormula: 'Triangle = (8/π²)·(sin x − sin 3x/9 + sin 5x/25 − …)'
    },
    orbit: { title: 'Orbits', hint: 'Drag the green arrow up or down — the planet’s starting speed.', circle: 'circular', escape: 'escape', bound: 'bound orbit (ellipse)', free: 'escapes (E ≥ 0)', year: 'yr', years: 'yr' },
    regression: { title: 'Regression by hand', hint: 'Drag the points or tap to add new ones. The least-squares line moves instantly.', residuals: 'Residuals', need: 'Add at least 2 points with different x.' },
    kmeans: { title: 'k-means step by step', hint: 'Press “Step”: points join the nearest centre, centres move to their mean. Tap to add a point.', read: 'Iteration {it} · inertia {inertia}', converged: 'converged' },
    knn: { title: 'k nearest neighbours', hint: 'Drag the yellow point. It gets the class with the majority among its k nearest.', map: 'Map', vote: 'Votes', blue: 'blue class', red: 'red class' },
    'nn-train': { title: 'A neural network learns', hint: 'A 2-H-1 network learns the class boundary live. Try 1 hidden neuron on XOR.', xor: 'XOR', circle: 'circle', spiral: 'spiral', hidden: 'Hidden: {n}', read: 'Epoch {e} · loss {loss} · accuracy {acc}%' }
  },
  cheat: {
    nav: 'Cheat sheet', title: 'Python cheat sheet', intro: 'The essentials of Python on one page. Open any example in the Playground with ▶.',
    copy: 'Copy', open: 'Open in the Playground', copied: 'Copied!'
  },
  search: {
    open: 'Search (Ctrl+K)', placeholder: 'Search a lesson, topic, function…', empty: 'Nothing found for “{q}”.', hint: 'Try: “recursion”, “sqlite”, “xor”, “gradient”',
    inTheory: 'in the theory', mission: 'mission', lab: 'lab'
  },
  ach: {
    first_run: { t: 'First step', d: 'Run your first Python program.' },
    first_error: { t: 'Learn from mistakes', d: 'See your first error (every programmer makes them!).' },
    errors_10: { t: 'Firefighter', d: 'Survive 10 errors and keep going.' },
    first_level: { t: 'Mission accomplished', d: 'Finish your first level.' },
    levels_10: { t: 'Decathlete', d: 'Finish 10 levels.' },
    all_levels: { t: 'Full crown', d: 'Finish every level in every world.' },
    first_boss: { t: 'Boss slayer', d: 'Defeat your first boss.' },
    three_stars: { t: 'Perfectionist', d: 'Earn 3 stars on a level.' },
    no_hints: { t: 'I can do it myself', d: 'Solve 5 challenges with no hints.' },
    perfect_quiz: { t: 'Top of the class', d: 'Answer every question in a quiz correctly.' },
    world_logic: { t: 'Gatekeeper', d: 'Finish every level of The Logic Gate.' },
    world_python: { t: 'Lord of the island', d: 'Finish every level of Python Island.' },
    world_math: { t: 'Summit conqueror', d: 'Finish Number Mountain.' },
    world_physics: { t: 'Lab assistant', d: 'Finish the Laboratory.' },
    world_data: { t: 'Mayor of data', d: 'Finish Data City.' },
    world_ai: { t: 'Agent maker', d: 'Finish the AI Tower.' },
    bugs_5: { t: 'Bug hunter', d: 'Fix 5 bugs.' },
    bugs_all: { t: 'Exorcist', d: 'Fix every bug.' },
    arena_200: { t: 'Gladiator', d: 'Score 200 points in the Arena.' },
    arena_combo_8: { t: 'Combo master', d: 'Get 8 right answers in a row in the Arena.' },
    streak_3: { t: 'A habit', d: 'Study 3 days in a row.' },
    streak_7: { t: 'Python week', d: 'Study 7 days in a row.' },
    daily: { t: 'Daily quest', d: 'Complete a daily challenge.' },
    playground_20: { t: 'Experimenter', d: 'Run 20 programs in the Playground.' },
    night_owl: { t: 'Night owl', d: 'Run code after 11 pm.' },
    level_5: { t: 'Level 5', d: 'Reach player level 5.' },
    practice_10: { t: 'In shape', d: 'Solve 10 practice tasks.' },
    practice_all: { t: 'Training champion', d: 'Solve every practice task.' },
    review_10: { t: 'Learning from mistakes', d: 'Fix 10 missed questions in review.' }
  }
}
