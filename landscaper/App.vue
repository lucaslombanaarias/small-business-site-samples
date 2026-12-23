<script setup lang="ts">
import { computed, ref } from 'vue'
import DemoForm from '../shared/DemoForm.vue'
import LangToggle from '../shared/LangToggle.vue'
import SampleBanner from '../shared/SampleBanner.vue'
import { t } from '../shared/i18n'
import { useSeo } from '../shared/seo'
import AreaMap from './AreaMap.vue'
import ServiceDrawing from './ServiceDrawing.vue'
import SitePhoto from './SitePhoto.vue'
import YardCalendar from './YardCalendar.vue'
import {
  areaHead,
  business,
  calendarHead,
  footer,
  gallery,
  galleryHead,
  intro,
  lawnPhoto,
  months,
  nav,
  quoteFields,
  quoteHead,
  seo,
  services,
  servicesHead,
  towns,
  ui,
} from './content'

useSeo(seo)

const thisMonth = new Date().getMonth()
const month = ref(thisMonth)
const current = computed(() => months[thisMonth]!)
</script>

<template>
  <a class="skip-link" href="#main">{{ t(ui.skip) }}</a>
  <SampleBanner />
  <header id="top" class="wrap top">
    <a class="brand" href="#top">{{ business.name }}</a>
    <nav :aria-label="t(ui.navLabel)">
      <a v-for="item in nav" :key="item.href" :href="item.href">{{ t(item.label) }}</a>
    </nav>
    <LangToggle />
  </header>

  <main id="main" tabindex="-1">
    <div class="intro">
      <div class="wrap intro-text">
        <h1>{{ t(intro.title) }}</h1>
        <div>
          <p>{{ t(intro.lead) }}</p>
          <a class="button" href="#quote">{{ t(intro.quote) }}</a>
        </div>
      </div>
      <div class="intro-photo">
        <SitePhoto :photo="intro.photo" eager />
        <div class="now">
          <p class="now-title">{{ t(current.name) }} {{ t(calendarHead.inYard) }}</p>
          <p>{{ t(current.tip) }}</p>
          <a href="#calendar">{{ t(intro.calendar) }}</a>
        </div>
      </div>
    </div>

    <section id="services" class="wrap section" aria-labelledby="services-title">
      <div class="head">
        <h2 id="services-title">{{ t(servicesHead.title) }}</h2>
        <p>{{ t(servicesHead.text) }}</p>
      </div>
      <div class="entries">
        <article v-for="service in services" :id="service.id" :key="service.id" class="entry">
          <ServiceDrawing :name="service.id" />
          <div class="entry-text">
            <h3>{{ t(service.name) }}</h3>
            <p>{{ t(service.about) }}</p>
          </div>
          <dl class="facts">
            <div>
              <dt>{{ t(ui.season) }}</dt>
              <dd>{{ t(service.season) }}</dd>
            </div>
            <div>
              <dt>{{ t(ui.visit) }}</dt>
              <dd>{{ t(service.visit) }}</dd>
            </div>
            <div>
              <dt>{{ t(ui.price) }}</dt>
              <dd class="price">{{ t(service.price) }}</dd>
            </div>
            <div class="includes">
              <dt>{{ t(ui.includes) }}</dt>
              <dd>
                <ul>
                  <li v-for="item in service.includes" :key="item.en">{{ t(item) }}</li>
                </ul>
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </section>

    <div class="band"><SitePhoto :photo="lawnPhoto" /></div>

    <section id="calendar" class="wrap section" aria-labelledby="calendar-title">
      <div class="head">
        <h2 id="calendar-title">{{ t(calendarHead.title) }}</h2>
        <p>{{ t(calendarHead.text) }}</p>
      </div>
      <YardCalendar v-model="month" />
    </section>

    <section id="gallery" class="section gallery-section" aria-labelledby="gallery-title">
      <div class="wrap">
        <div class="head">
          <h2 id="gallery-title">{{ t(galleryHead.title) }}</h2>
          <div>
            <p>{{ t(galleryHead.text) }}</p>
            <p class="stock-note">{{ t(galleryHead.note) }}</p>
          </div>
        </div>
        <div class="gallery">
          <figure v-for="item in gallery" :key="item.id" :class="`g-${item.id}`">
            <SitePhoto :photo="item.photo" />
            <figcaption>{{ t(item.caption) }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="area" class="wrap section area" aria-labelledby="area-title">
      <div class="area-text">
        <h2 id="area-title">{{ t(areaHead.title) }}</h2>
        <p>{{ t(areaHead.text) }}</p>
      </div>
      <AreaMap />
      <div class="area-list">
        <table class="towns">
          <thead>
            <tr>
              <th scope="col">{{ t(areaHead.town) }}</th>
              <th scope="col">{{ t(areaHead.day) }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="town in towns" :key="town.name">
              <th scope="row">{{ town.name }}</th>
              <td>{{ t(town.day) }}</td>
            </tr>
          </tbody>
        </table>
        <p>{{ t(areaHead.outside) }}</p>
      </div>
    </section>

    <section id="quote" class="quote" aria-labelledby="quote-title">
      <div class="wrap quote-grid">
        <div class="quote-text">
          <h2 id="quote-title">{{ t(quoteHead.title) }}</h2>
          <p>{{ t(quoteHead.text) }}</p>
          <ol>
            <li v-for="step in quoteHead.steps" :key="step.en">{{ t(step) }}</li>
          </ol>
          <p>
            {{ t(quoteHead.direct) }}<br />
            <a class="phone" :href="business.phoneHref">{{ business.phone }}</a>
          </p>
        </div>
        <DemoForm :fields="quoteFields" :submit="quoteHead.submit" />
      </div>
    </section>
  </main>

  <footer class="foot">
    <div class="wrap foot-grid">
      <div>
        <h2>{{ t(footer.visit) }}</h2>
        <p>{{ business.name }}<br />{{ business.street }}</p>
      </div>
      <div>
        <h2>{{ t(footer.contact) }}</h2>
        <p>
          <a :href="business.phoneHref">{{ business.phone }}</a>
          <a :href="`mailto:${business.email}`">{{ business.email }}</a>
        </p>
      </div>
      <div>
        <h2>{{ t(footer.hours) }}</h2>
        <p v-for="line in footer.hoursLines" :key="line.en">{{ t(line) }}</p>
      </div>
      <p class="invented">{{ t(footer.invented) }}</p>
    </div>
  </footer>
</template>
