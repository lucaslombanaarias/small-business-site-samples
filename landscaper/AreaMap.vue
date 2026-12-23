<script setup lang="ts">
import { t } from '../shared/i18n'
import { areaHead, towns } from './content'

const trees = [
  [124, 138], [144, 128], [136, 154], [330, 58], [350, 66], [556, 330], [540, 346], [562, 352], [378, 498],
  [398, 508], [386, 518], [88, 424], [108, 434], [402, 212], [420, 220], [214, 160], [232, 520], [66, 250], [84, 262],
]
const hills = [
  [494, 184], [518, 200], [474, 206], [150, 476], [470, 490], [360, 380], [386, 390],
]
</script>

<template>
  <svg class="map" viewBox="0 0 640 600" role="img" :aria-label="t(areaHead.map)">
    <path
      class="map-area"
      d="M250 28c122-16 252 30 312 138 52 94 40 240-24 324-78 96-258 96-362 34C76 464 22 384 40 274 56 152 126 44 250 28Z"
    />
    <path class="map-river" d="M602-10c-62 82-70 186-172 206-100 18-198 28-202 116-4 74-44 82-34 142 12 74 140 72 184 156" />
    <g class="map-road">
      <path d="M318 300c-50-30-90-70-160-94M318 300c-70 6-130 34-190 50S50 372-10 380M318 300c-8 60-20 110-30 162M318 300c60 30 100 80 150 128s90 90 120 180M318 300c60-14 110-22 166-28s100-10 166-6M318 300c30-60 60-110 94-162M412 138c-60-22-110-36-174-46S130 40 100-10M158 206c20-46 44-80 80-114M412 138c30 50 50 90 72 134" />
    </g>
    <g class="map-hill">
      <path v-for="([x, y], i) in hills" :key="i" :d="`M${x} ${y}q14-24 28 0M${x! + 9} ${y! - 2}q5-9 9-9`" />
    </g>
    <g class="map-tree">
      <g v-for="([x, y], i) in trees" :key="i" :transform="`translate(${x} ${y})`">
        <path d="M0 10V2" />
        <ellipse cx="0" cy="-4" rx="6.5" ry="8.5" />
      </g>
    </g>
    <g v-for="(town, i) in towns" :key="town.name" :class="i === 0 ? 'map-base' : 'map-town'">
      <path v-if="i === 0" :d="`M${town.x - 15} ${town.y + 11}v-15l15-13 15 13v15Z`" />
      <circle v-else :cx="town.x" :cy="town.y" r="7" />
      <text :x="town.x" :y="town.y + (i === 0 ? 37 : 32)" text-anchor="middle">{{ town.name }}</text>
    </g>
    <g class="map-compass" transform="translate(592 548)">
      <path d="M0-26 7 0 0 26-7 0Z" />
      <path class="north" d="M0-26 7 0H-7Z" />
      <text y="-33" text-anchor="middle">N</text>
    </g>
  </svg>
</template>
