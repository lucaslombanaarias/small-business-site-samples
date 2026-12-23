<script setup lang="ts">
import DemoForm from '../shared/DemoForm.vue'
import LangToggle from '../shared/LangToggle.vue'
import SampleBanner from '../shared/SampleBanner.vue'
import { t } from '../shared/i18n'
import { useSeo } from '../shared/seo'
import Mazorca from './Mazorca.vue'
import MenuCard from './MenuCard.vue'
import StreetMap from './StreetMap.vue'
import { address, email, fields, hero, masa, nav, phone, photoAlt, reserve, seo, stockNote, ui, visit } from './content'
import { hoursText, week, weekOrder } from './hours'
import comalSmall from './photos/comal-640.avif'
import comalLarge from './photos/comal-1280.avif'

useSeo(seo)

const todayIndex = new Date().getDay()
</script>

<template>
  <a class="skip-link" href="#main">{{ t(ui.skip) }}</a>
  <SampleBanner />
  <header id="top" class="site-header wrap">
    <a class="wordmark" href="#top" :aria-label="t(ui.home)">Mesa Mazorca</a>
    <nav :aria-label="t(ui.nav)">
      <a v-for="link in nav" :key="link.href" :href="link.href">{{ t(link.label) }}</a>
    </nav>
    <LangToggle />
  </header>
  <div class="papel"></div>

  <main id="main" tabindex="-1">
    <section class="hero wrap">
      <div class="hero-text">
        <h1 lang="es">
          <template v-for="word in hero.words" :key="word"><span>{{ word }}</span>{{ ' ' }}</template>
        </h1>
        <p>{{ t(hero.text) }}</p>
        <div class="hero-actions">
          <a class="button" href="#reserve">{{ t(hero.reserve) }}</a>
          <a class="text-link" href="#visit">{{ t(hero.hours) }}</a>
        </div>
      </div>
      <Mazorca class="mazorca" />
    </section>

    <MenuCard />

    <section class="masa wrap" aria-labelledby="masa-title">
      <img
        :src="comalSmall"
        :srcset="`${comalSmall} 640w, ${comalLarge} 1280w`"
        sizes="(min-width: 900px) 55vw, 100vw"
        width="1280"
        height="853"
        loading="lazy"
        :alt="t(photoAlt.comal)"
      />
      <div>
        <h2 id="masa-title">{{ t(masa.title) }}</h2>
        <ol>
          <li v-for="step in masa.steps" :key="step.en">{{ t(step) }}</li>
        </ol>
      </div>
    </section>

    <section id="visit" class="visit" aria-labelledby="visit-title">
      <div class="wrap visit-grid">
        <div>
          <h2 id="visit-title">{{ t(visit.title) }}</h2>
          <dl class="hours">
            <div v-for="day in weekOrder" :key="day" :class="{ 'is-today': day === todayIndex }">
              <dt>
                {{ t(week[day].day) }}<template v-if="day === todayIndex">, {{ t(ui.today) }}</template>
              </dt>
              <dd>{{ t(hoursText(week[day].open)) }}</dd>
            </div>
          </dl>
          <ul class="contact">
            <li>
              {{ t(visit.call) }} <a :href="phone.href">{{ phone.label }}</a>
            </li>
            <li>
              {{ t(visit.write) }} <a :href="`mailto:${email}`">{{ email }}</a>
            </li>
          </ul>
        </div>
        <div class="where">
          <address>{{ address[0] }}<br />{{ address[1] }}</address>
          <StreetMap />
          <p>{{ t(visit.directions) }}</p>
        </div>
      </div>
    </section>

    <section id="reserve" class="reserve wrap" aria-labelledby="reserve-title">
      <div class="reserve-text">
        <h2 id="reserve-title">{{ t(reserve.title) }}</h2>
        <p>{{ t(reserve.text) }}</p>
        <p>{{ t(reserve.walkIn) }}</p>
      </div>
      <DemoForm :fields="fields" :submit="reserve.submit" />
    </section>
  </main>

  <footer class="site-footer">
    <div class="papel"></div>
    <div class="wrap">
      <p class="wordmark">Mesa Mazorca</p>
      <p>{{ address.join(', ') }}</p>
      <p>
        <a :href="phone.href">{{ phone.label }}</a>
      </p>
      <p>
        <a href="#menu">{{ t(nav[0].label) }}</a>
      </p>
      <p class="stock-note">{{ t(stockNote) }}</p>
    </div>
  </footer>
</template>
