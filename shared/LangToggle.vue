<script setup lang="ts">
import { lang, t, type Lang } from './i18n'

const options: { code: Lang; short: string; name: string }[] = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'es', short: 'ES', name: 'Español' },
]
</script>

<template>
  <div class="lang-toggle" role="group" :aria-label="t({ en: 'Language', es: 'Idioma' })">
    <button
      v-for="option in options"
      :key="option.code"
      type="button"
      :lang="option.code"
      :aria-pressed="lang === option.code"
      @click="lang = option.code"
    >
      <span aria-hidden="true">{{ option.short }}</span>
      <span class="visually-hidden">{{ option.short }}, {{ option.name }}</span>
    </button>
  </div>
</template>

<style scoped>
.lang-toggle {
  display: inline-flex;
  border: 1px solid currentColor;
  border-radius: var(--toggle-radius, 0);
  overflow: hidden;
}
button {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 0.6rem;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}
button[aria-pressed='true'] {
  background: var(--toggle-on-bg, #111);
  color: var(--toggle-on-fg, #fff);
}
button:focus-visible {
  outline-offset: -5px;
}
button[aria-pressed='true']:focus-visible {
  outline-color: currentColor;
}
</style>
