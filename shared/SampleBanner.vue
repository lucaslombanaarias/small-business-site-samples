<script setup lang="ts">
import { t } from './i18n'

defineProps<{ home?: boolean }>()
const base = import.meta.env.BASE_URL
</script>

<template>
  <aside class="sample-banner" :aria-label="t({ en: 'About this sample', es: 'Sobre esta muestra' })">
    <strong>{{ t({ en: 'Sample site by Lucas Lombana', es: 'Sitio de muestra de Lucas Lombana' }) }}</strong>
    <a v-if="!home" :href="base">{{ t({ en: 'See all samples', es: 'Ver todas' }) }}</a>
  </aside>
</template>

<style scoped>
.sample-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0 1.25rem;
  min-height: 2.75rem;
  padding: 0.25rem 1rem;
  background: var(--banner-bg, #111);
  color: var(--banner-fg, #fff);
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: center;
}
strong {
  font-weight: 600;
}
a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-underline-offset: 0.2em;
  padding-inline: 0.6rem;
  margin-inline: -0.6rem;
}
a:focus-visible {
  outline-color: currentColor;
  outline-offset: -5px;
}
</style>
