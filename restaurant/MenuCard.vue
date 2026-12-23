<script setup lang="ts">
import { t } from '../shared/i18n'
import { menu, menuNote, menuTitle, photoAlt, ui } from './content'
import elotesSmall from './photos/elotes-480.avif'
import elotesLarge from './photos/elotes-800.avif'
import tacosSmall from './photos/tacos-480.avif'
import tacosLarge from './photos/tacos-800.avif'

/** Photos sit under these sections. */
const photos = {
  antojitos: { small: elotesSmall, large: elotesLarge, height: 1000, alt: photoAlt.elotes },
  tacos: { small: tacosSmall, large: tacosLarge, height: 533, alt: photoAlt.tacos },
}
const photoFor = (id: string) => photos[id as keyof typeof photos]
</script>

<template>
  <section id="menu" class="menu-card" aria-labelledby="menu-title">
    <div class="menu-paper">
      <div class="menu-head">
        <h2 id="menu-title">{{ t(menuTitle) }}</h2>
        <nav :aria-label="t(ui.menuNav)">
          <a v-for="section in menu" :key="section.id" :href="`#${section.id}`">{{ t(section.title) }}</a>
        </nav>
      </div>
      <div class="menu-columns">
        <template v-for="section in menu" :key="section.id">
          <section :id="section.id" class="menu-section" :aria-labelledby="`${section.id}-title`">
            <h3 :id="`${section.id}-title`">{{ t(section.title) }}</h3>
            <p v-if="section.note" class="menu-section-note">{{ t(section.note) }}</p>
            <ul>
              <li v-for="dish in section.dishes" :key="dish.name">
                <p class="dish-line">
                  <span class="dish-name" lang="es">{{ dish.name }}</span>
                  <span class="dish-dots" aria-hidden="true"></span>
                  <span class="dish-price">{{ dish.price }}</span>
                </p>
                <p class="dish-about">
                  <strong v-if="dish.veg">{{ t(ui.vegetarian) }}{{ ' ' }}</strong>{{ t(dish.about) }}
                </p>
              </li>
            </ul>
          </section>
          <img
            v-if="photoFor(section.id)"
            :src="photoFor(section.id).small"
            :srcset="`${photoFor(section.id).small} 480w, ${photoFor(section.id).large} 800w`"
            sizes="(min-width: 1100px) 24rem, (min-width: 700px) 45vw, 86vw"
            width="800"
            :height="photoFor(section.id).height"
            loading="lazy"
            :alt="t(photoFor(section.id).alt)"
          />
        </template>
      </div>
      <p class="menu-note">{{ t(menuNote) }}</p>
    </div>
  </section>
</template>
