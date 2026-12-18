import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { contentFor } from '@/content'

/** Lesson content in the current interface language (reactive). */
export function useContent () {
  const { locale } = useI18n()
  return computed(() => contentFor(locale.value))
}
