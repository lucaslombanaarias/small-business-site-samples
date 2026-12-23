<script setup lang="ts">
defineProps<{ tool: 'clipper' | 'shears' | 'comb' }>()

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
</script>

<template>
  <!-- Flat cut-out shapes in the current text color. Decorative. -->
  <svg v-if="tool === 'clipper'" viewBox="0 0 200 420" fill="currentColor" aria-hidden="true">
    <rect v-for="i in range(13)" :key="i" :x="38 + i * 9.8" y="0" width="6" height="30" />
    <path d="M34 26h132v26H34z" />
    <path fill-rule="evenodd" d="M44 60h112l14 90-20 214H50L30 150zM100 118a26 26 0 1 0 0 52 26 26 0 0 0 0-52zM84 214h32v74H84z" />
    <path d="M88 372h24v48H88z" />
  </svg>
  <svg v-else-if="tool === 'shears'" viewBox="0 0 260 420" fill="currentColor" aria-hidden="true">
    <path d="M196 0 118 226l-22 60 26 10 26-58z" />
    <path d="M64 0l78 226 22 60-26 10-26-58z" />
    <path fill-rule="evenodd" d="M74 276a58 58 0 1 0 0 116 58 58 0 0 0 0-116zm0 26a32 32 0 1 1 0 64 32 32 0 0 1 0-64z" />
    <path fill-rule="evenodd" d="M186 276a58 58 0 1 0 0 116 58 58 0 0 0 0-116zm0 26a32 32 0 1 1 0 64 32 32 0 0 1 0-64z" />
  </svg>
  <svg v-else viewBox="0 0 560 150" fill="currentColor" aria-hidden="true">
    <path d="M10 14Q280-14 550 14L560 50H0z" />
    <path d="M0 48h20l-5 102H7zM540 48h20l-7 102h-8z" />
    <path v-for="i in range(19)" :key="`a${i}`" :d="`M${26 + i * 14.4} 48h9l-3 92h-3z`" />
    <path v-for="i in range(27)" :key="`b${i}`" :d="`M${301 + i * 8.8} 48h5l-1.5 92h-2z`" />
  </svg>
</template>
