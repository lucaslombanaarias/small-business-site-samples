import { watchEffect } from 'vue'
import { t, type Text } from './i18n'

function setMeta(selector: string, value: string) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

/**
 * Keeps the title and description in step with the language toggle.
 * The English versions also live in each index.html so crawlers see them
 * before any script runs.
 */
export function useSeo(seo: { title: Text; description: Text }) {
  watchEffect(() => {
    const title = t(seo.title)
    const description = t(seo.description)
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
  })
}
