import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import { Lang } from 'quasar'
import langBg from 'quasar/lang/bg'
import langEn from 'quasar/lang/en-US'
import bg from '@/i18n/bg'
import en from '@/i18n/en'

const KEY = 'pyquest-locale'

function initialLocale () {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'bg' || saved === 'en') return saved
  } catch (e) { /* storage blocked */ }
  return (navigator.language || 'bg').toLowerCase().startsWith('bg') ? 'bg' : 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: { bg, en }
})

/** Switch interface + lesson language ('bg' | 'en'). */
export function setLocale (loc) {
  i18n.global.locale.value = loc
  try { localStorage.setItem(KEY, loc) } catch (e) { /* ignore */ }
  Lang.set(loc === 'bg' ? langBg : langEn)
  document.documentElement.lang = loc
}

export default defineBoot(({ app }) => {
  app.use(i18n)
  setLocale(i18n.global.locale.value)
})
