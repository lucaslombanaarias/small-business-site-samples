import { ref, watch } from 'vue'

export type Lang = 'en' | 'es'
export type Text = Record<Lang, string>

const KEY = 'sample-sites-lang'

function savedLang(): Lang {
  try {
    return localStorage.getItem(KEY) === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export const lang = ref<Lang>(savedLang())

watch(
  lang,
  (value) => {
    document.documentElement.lang = value
    try {
      localStorage.setItem(KEY, value)
    } catch {
      // Storage can be blocked. The toggle still works for this visit.
    }
  },
  { immediate: true },
)

/** Returns the text for the current language. */
export function t(text: Text): string {
  return text[lang.value]
}
