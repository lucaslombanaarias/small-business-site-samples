<script setup lang="ts">
import { t } from '../shared/i18n'
import { visit } from './content'
</script>

<template>
  <svg class="map" viewBox="0 0 480 400" role="img" :aria-label="t(visit.map)">
    <g fill="none" stroke="#f9bf21" stroke-width="40">
      <path d="M0 158c120-6 300 5 480-3" />
      <path d="M306 0c-5 120 4 270-2 400" />
      <path stroke-width="24" d="M58 0c4 130-5 260 1 400M0 352c150 5 330-4 480 1" />
    </g>
    <g fill="#c4321a">
      <path d="M334 14h146v118l-146 3zM334 186l146-3v150l-145 3zM0 186h40l2 146H0zM0 14h42l2 116H0z" />
    </g>
    <path fill="none" stroke="#f9bf21" stroke-width="3" stroke-dasharray="9 7" d="m86 262 188-3 1 68-188 2z" />
    <path fill="none" stroke="#f9bf21" stroke-width="3" stroke-linecap="round" d="M284 294h-28m10-10-11 10 11 10" />
    <path fill="#ffe594" d="m84 188 194-3 1 62-194 3z" />
    <g fill="#f9bf21" transform="translate(-206)">
      <path d="M352 102c-20 0-26-18-15-29-4-17 17-28 28-17 14-8 30 6 24 20 10 12 0 27-15 26h-6v18h-8v-18z" />
      <path d="M430 66c-15 0-20-14-11-22-3-13 13-21 21-13 11-6 23 5 18 15 8 9 0 20-11 20h-5v15h-7V66z" />
    </g>
    <g font-size="20" font-weight="700" text-anchor="middle" fill="#8f1408">
      <text x="181" y="164" lang="en">Alder Street</text>
      <text lang="en" transform="translate(298 275) rotate(90)">Third Street</text>
      <text x="181" y="225">Mesa Mazorca</text>
      <text x="212" y="126" fill="#ffe594">{{ t(visit.park) }}</text>
      <text x="169" y="301" font-size="18" fill="#ffe594">{{ t(visit.parking) }}</text>
    </g>
  </svg>
</template>
