import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import { Lang, Loading } from 'quasar'
import langBg from 'quasar/lang/bg'
import langEn from 'quasar/lang/en-US'
import bg from '@/i18n/bg'
import en from '@/i18n/en'
import { loadContent, contentFor, isContentLoaded } from '@/content'

const KEY = 'pyquest-locale'
const NAV_TITLES = { arena: 'nav.arena', bugs: 'nav.bugs', daily: 'nav.daily', playground: 'nav.playground', labs: 'labs.nav', cheatsheet: 'cheat.nav', trophies: 'nav.trophies', profile: 'nav.profile' }
let appRouter = null

function initialLocale () {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'bg' || saved === 'en') return saved
  } catch (e) { /* storage blocked */ }
  return (navigator.language || 'bg').toLowerCase().startsWith('bg') ? 'bg' : 'en'
}

// Start downloading the lessons as soon as this module is evaluated — in parallel with the
// Game Book Hub boot (cloud save), which runs first and may wait on the network.
const firstLocale = initialLocale()
loadContent(firstLocale).catch(() => { /* retried in setLocale() */ })

export const i18n = createI18n({
  legacy: false,
  locale: firstLocale,
  fallbackLocale: 'en',
  messages: { bg, en }
})

/** Browser tab title (and meta description) in the current language, for the given route. */
export function updateDocumentTitle (route = appRouter?.currentRoute.value) {
  const { t, locale } = i18n.global
  const app = 'PyQuest | Game Book Hub'
  const tagline = t('app.tagline').replace(/\.$/, '')
  let title = `PyQuest – ${tagline.charAt(0).toLowerCase()}${tagline.slice(1)} | Game Book Hub`
  try {
    const c = contentFor(locale.value)
    const world = route?.params?.worldId && c?.worlds.find((w) => w.id === route.params.worldId)
    if (route?.name === 'level' && world) {
      const level = world.levels.find((l) => l.id === route.params.levelId)
      if (level) title = `${level.title} · ${world.title} · ${app}`
    } else if (route?.name === 'world' && world) {
      title = `${world.title} · ${app}`
    } else if (NAV_TITLES[route?.name]) {
      title = `${t(NAV_TITLES[route.name])} · ${app}`
    }
  } catch (e) { /* keep the default title */ }
  document.title = title
  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', t('app.description'))
}

/** Switch interface + lesson language ('bg' | 'en'). Downloads that language's lessons first. */
export async function setLocale (loc, { persist = true } = {}) {
  if (!isContentLoaded(loc)) {
    // first switch to this language: its lessons are downloaded now (usually well under a second)
    const timer = appRouter?.currentRoute.value.matched.length ? setTimeout(() => Loading.show({ delay: 0, backgroundColor: 'dark' }), 200) : null
    try {
      await loadContent(loc)
    } finally {
      clearTimeout(timer)
      Loading.hide()
    }
  }
  i18n.global.locale.value = loc
  if (persist) { try { localStorage.setItem(KEY, loc) } catch (e) { /* ignore */ } }
  Lang.set(loc === 'bg' ? langBg : langEn)
  document.documentElement.lang = loc
  updateDocumentTitle()
}

export default defineBoot(async ({ app, router }) => {
  appRouter = router
  app.use(i18n)
  // start-up: only remember the language once the player picks one explicitly
  await setLocale(i18n.global.locale.value, { persist: false })
  router.afterEach((to) => updateDocumentTitle(to))
})
