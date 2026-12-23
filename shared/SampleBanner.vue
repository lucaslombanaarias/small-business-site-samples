<script setup lang="ts">
import { t } from './i18n'

defineProps<{ home?: boolean }>()
const base = import.meta.env.BASE_URL
</script>

<template>
  <aside class="sample-banner" :aria-label="t({ en: 'About this sample', es: 'Sobre esta muestra' })">
    <strong>{{ t({ en: 'Sample site by Lucas Lombana', es: 'Sitio de muestra de Lucas Lombana' }) }}</strong>
    <a v-if="!home" :href="base">{{ t({ en: 'See all samples', es: 'Ver todas las muestras' }) }}</a>
  </aside>
</template>

<style scoped>
.sample-banner {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.15rem 1.25rem;
  padding: 0.5rem 1rem;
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
  color: inherit;
  text-underline-offset: 0.2em;
}
</style>
