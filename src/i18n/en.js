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
