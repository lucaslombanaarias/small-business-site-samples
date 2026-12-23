<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { t } from '../shared/i18n'
import { gallery, photos, ui } from './content'
import { src, srcset } from './images'

const strip = ref<HTMLElement>()
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const el = strip.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 8
}
onMounted(update)

/** Smoothness comes from CSS, so it follows the reduced-motion setting. */
function move(direction: 1 | -1) {
  const el = strip.value
  el?.scrollBy({ left: direction * el.clientWidth * 0.7 })
}
</script>

<template>
  <div class="strip-head wrap">
    <h2 id="gallery-title">{{ t(gallery.title) }}</h2>
    <div class="strip-buttons">
      <button type="button" :aria-label="t(ui.back)" :aria-disabled="atStart" @click="move(-1)">
        <svg viewBox="0 0 48 24" aria-hidden="true"><path d="M14 2 4 12l10 10M4 12h42" /></svg>
      </button>
      <button type="button" :aria-label="t(ui.next)" :aria-disabled="atEnd" @click="move(1)">
        <svg viewBox="0 0 48 24" aria-hidden="true"><path d="m34 2 10 10-10 10M44 12H2" /></svg>
      </button>
    </div>
  </div>
  <div ref="strip" class="strip" role="region" :aria-label="t(gallery.region)" tabindex="0" @scroll.passive="update">
    <img
      v-for="photo in photos"
      :key="photo.file"
      :src="src(photo.file)"
      :srcset="srcset(photo.file)"
      sizes="(min-width: 900px) 30rem, 70vw"
      :width="photo.w"
      :height="photo.h"
      :alt="t(photo.alt)"
      loading="lazy"
      decoding="async"
    />
  </div>
  <p class="strip-note wrap">{{ t(gallery.note) }}</p>
</template>
