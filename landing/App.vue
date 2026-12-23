<script setup lang="ts">
import LangToggle from '../shared/LangToggle.vue'
import SampleBanner from '../shared/SampleBanner.vue'
import { lang, t, type Text } from '../shared/i18n'
import { useSeo } from '../shared/seo'

const base = import.meta.env.BASE_URL
const previews = import.meta.glob<string>('./previews/*.avif', { eager: true, import: 'default' })
const preview = (image: string, width: number) => previews[`./previews/${image}-${lang.value}-${width}.avif`]!

useSeo({
  title: {
    en: 'Small business website samples by Lucas Lombana',
    es: 'Muestras de sitios web para negocios, por Lucas Lombana',
  },
  description: {
    en: 'Three sample websites by Lucas Lombana: a restaurant, a barber shop and a landscaper. Each one works on phones and in English and Spanish.',
    es: 'Tres sitios web de muestra de Lucas Lombana: un restaurante, una barbería y una empresa de jardinería. Todos funcionan en el celular, en inglés y en español.',
  },
})

const samples: { path: string; name: string; about: Text; go: Text; bg: string; fg: string; image: string }[] = [
  {
    path: 'restaurant/',
    image: 'restaurant',
    name: 'Mesa Mazorca',
    about: {
      en: 'A restaurant site built around its menu, with prices, hours, directions and a reservation request.',
      es: 'Un restaurante con el menú como protagonista: precios, horarios, cómo llegar y solicitud de reservación.',
    },
    go: { en: 'Open the restaurant site', es: 'Abrir el sitio del restaurante' },
    bg: '#9c170b',
    fg: '#fff3d6',
  },
  {
    path: 'barber/',
    image: 'barber',
    name: 'Tallow & Tine',
    about: {
      en: 'A barber shop site with a full price list, the barbers, a gallery and a booking request.',
      es: 'Una barbería con lista de precios completa, los barberos, galería y solicitud de cita.',
    },
    go: { en: 'Open the barber site', es: 'Abrir el sitio de la barbería' },
    bg: '#1f3df5',
    fg: '#ffffff',
  },
  {
    path: 'landscaper/',
    image: 'landscaper',
    name: 'Marlbrook Yard Co.',
    about: {
      en: 'A landscaper site with services, a photo gallery, a map of its service area and a quote request.',
      es: 'Una empresa de jardinería con servicios, galería de fotos, mapa de cobertura y solicitud de cotización.',
    },
    go: { en: 'Open the landscaper site', es: 'Abrir el sitio de jardinería' },
    bg: '#34492c',
    fg: '#f3f1e9',
  },
]
</script>

<template>
  <a class="skip-link" href="#main">{{ t({ en: 'Skip to content', es: 'Ir al contenido' }) }}</a>
  <SampleBanner home />
  <header class="wrap top">
    <span>Lucas Lombana</span>
    <LangToggle />
  </header>
  <main id="main" tabindex="-1">
    <div class="wrap intro">
      <h1>{{ t({ en: 'Simple, fast websites for small businesses', es: 'Sitios web simples y rápidos para negocios pequeños' }) }}</h1>
      <p>
        {{
          t({
            en: 'These three sites are samples. The businesses are invented, but the sites work: open one on your phone, switch the language or try the form.',
            es: 'Estos tres sitios son muestras. Los negocios son inventados, pero los sitios funcionan: abre uno en tu celular, cambia el idioma o prueba el formulario.',
          })
        }}
      </p>
    </div>
    <ul class="samples">
      <li v-for="(sample, index) in samples" :key="sample.path" class="sample" :style="{ '--bg': sample.bg, '--fg': sample.fg }">
        <a class="wrap" :href="base + sample.path">
          <div>
            <h2>{{ sample.name }}</h2>
            <p>{{ t(sample.about) }}</p>
            <p class="go">{{ t(sample.go) }}</p>
          </div>
          <img
            :src="preview(sample.image, 960)"
            :srcset="`${preview(sample.image, 480)} 480w, ${preview(sample.image, 960)} 960w`"
            sizes="(min-width: 800px) 42rem, calc(100vw - 2.5rem)"
            width="960"
            height="600"
            :loading="index === 0 ? 'eager' : 'lazy'"
            alt=""
          />
        </a>
      </li>
    </ul>
  </main>
  <footer class="wrap">
    <p>
      {{
        t({
          en: 'Sample sites by Lucas Lombana, made with Vue and TypeScript. The forms are demos and send nothing.',
          es: 'Sitios de muestra de Lucas Lombana, hechos con Vue y TypeScript. Los formularios son de demostración y no envían nada.',
        })
      }}
    </p>
  </footer>
</template>
