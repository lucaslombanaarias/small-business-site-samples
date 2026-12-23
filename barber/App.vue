<script setup lang="ts">
import DemoForm from '../shared/DemoForm.vue'
import LangToggle from '../shared/LangToggle.vue'
import SampleBanner from '../shared/SampleBanner.vue'
import { lang, t } from '../shared/i18n'
import { useSeo } from '../shared/seo'
import PhotoStrip from './PhotoStrip.vue'
import ToolArt from './ToolArt.vue'
import { fields } from './booking'
import {
  barbers,
  barbersText,
  booking,
  dayShort,
  footer,
  hero,
  hours,
  nav,
  openDays,
  prices,
  quick,
  seo,
  services,
  shop,
  ui,
} from './content'
import { src, srcset } from './images'

useSeo(seo)

const tools = { odell: 'clipper', marisol: 'shears', teo: 'comb' } as const
</script>

<template>
  <a class="skip-link" href="#main">{{ t(ui.skip) }}</a>
  <SampleBanner />

  <header id="top" class="top">
    <a class="brand" href="#top" :aria-label="t(ui.home)">{{ shop.name }}</a>
    <nav :aria-label="t(ui.nav)">
      <a v-for="link in nav" :key="link.href" :href="link.href">{{ t(link.label) }}</a>
    </nav>
    <LangToggle />
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <div class="hero-type">
        <h1>
          <template v-for="(line, i) in hero.lines" :key="i">
            <span :style="{ '--em': line.em[lang] }">{{ t(line.text) }}</span>{{ ' ' }}
          </template>
        </h1>
      </div>
      <img
        class="hero-photo"
        :src="src('hero')"
        :srcset="srcset('hero')"
        sizes="(min-width: 900px) 36vw, 82vw"
        width="1100"
        height="1375"
        :alt="t(hero.alt)"
        fetchpriority="high"
      />
      <div class="hero-text">
        <p>{{ t(hero.about) }}</p>
        <a class="button" href="#book">{{ t(hero.book) }}</a>
        <a class="plain" :href="shop.phoneHref">{{ t(hero.call) }}</a>
      </div>
    </section>

    <section id="prices" class="prices" aria-labelledby="prices-title">
      <div class="wrap prices-head">
        <h2 id="prices-title">{{ t(prices.title) }}</h2>
        <p>{{ t(prices.intro) }}</p>
      </div>
      <ul class="big-list">
        <li v-for="service in services" :key="service.id" :class="{ slab: service.id === 'combo' }">
          <div class="wrap">
            <h3>{{ t(service.name) }}</h3>
            <p class="price">${{ service.price }}</p>
            <p class="about">{{ t(service.about) }}</p>
            <p class="time">{{ service.minutes }} {{ t(prices.minutes) }}</p>
          </div>
        </li>
      </ul>
      <div class="wrap quick">
        <h3>{{ t(prices.smallTitle) }}</h3>
        <ul>
          <li v-for="service in quick" :key="service.id">
            <h4>{{ t(service.name) }}</h4>
            <p class="price">${{ service.price }}</p>
            <p class="about">{{ t(service.about) }}</p>
            <p class="time">{{ service.minutes }} {{ t(prices.minutes) }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="barbers" class="barbers" aria-labelledby="barbers-title">
      <div class="barbers-head">
        <h2 id="barbers-title">{{ t(barbersText.title) }}</h2>
        <p>{{ t(barbersText.intro) }}</p>
      </div>
      <article v-for="barber in barbers" :key="barber.id" class="barber" :class="barber.id">
        <ToolArt :tool="tools[barber.id]" />
        <div class="barber-text">
          <h3>{{ barber.name }}</h3>
          <p>{{ t(barber.about) }}</p>
          <p class="works">{{ t(barbersText.works) }} {{ t(barber.when) }}.</p>
          <ul class="days" aria-hidden="true">
            <li v-for="day in openDays" :key="day" :class="{ on: barber.days.includes(day) }">
              {{ t(dayShort[day]) }}
            </li>
          </ul>
        </div>
      </article>
    </section>

    <section id="gallery" class="gallery" aria-labelledby="gallery-title">
      <PhotoStrip />
    </section>

    <section id="hours" class="hours" aria-labelledby="hours-title">
      <div class="wrap hours-grid">
        <div>
          <h2 id="hours-title">{{ t(hours.title) }}</h2>
          <dl>
            <div v-for="row in hours.rows" :key="row.days.en">
              <dt>{{ t(row.days) }}</dt>
              <dd>{{ t(row.time) }}</dd>
            </div>
          </dl>
          <p class="last">{{ t(hours.last) }}</p>
        </div>
        <div class="where">
          <h2>{{ t(hours.whereTitle) }}</h2>
          <address>
            <strong>{{ shop.street }}</strong>
            <span>{{ shop.town }}</span>
          </address>
          <p>{{ t(hours.where) }}</p>
          <p class="contact">
            <a :href="shop.phoneHref">{{ shop.phone }}</a>
            <a :href="`mailto:${shop.email}`">{{ shop.email }}</a>
          </p>
        </div>
      </div>
    </section>

    <section id="book" class="book" aria-labelledby="book-title">
      <div class="wrap book-grid">
        <div>
          <h2 id="book-title">{{ t(booking.title) }}</h2>
          <p>{{ t(booking.intro) }}</p>
          <p>
            {{ t(booking.same) }} <a :href="shop.phoneHref">{{ shop.phone }}</a>
          </p>
        </div>
        <DemoForm :fields="fields" :submit="booking.submit" />
      </div>
    </section>
  </main>

  <footer class="foot">
    <div class="teeth" aria-hidden="true"></div>
    <div class="wrap">
      <p class="foot-name">{{ shop.name }}</p>
      <p>{{ t(footer.line) }}, {{ shop.street }}, {{ shop.town }}</p>
      <a href="#top">{{ t(footer.again) }}</a>
    </div>
  </footer>
</template>
