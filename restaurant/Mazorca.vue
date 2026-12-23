<script setup lang="ts">
/** A flat ear of corn with mixed kernels, drawn row by row. Decorative. */
const ROWS = 18
const ACROSS = 7
const ROW_HEIGHT = 27
const colors = ['#ffe594', '#ffe594', '#e8791c', '#ffe594', '#c4321a', '#fff0bf', '#ffe594', '#7d1208', '#fff0bf', '#e8791c', '#ffe594']

const halfWidth = (row: number) => 116 * Math.sqrt(1 - ((row - 11) / 13.2) ** 2)

/** The cob sits just outside the kernels, so it follows the same curve. */
const side = Array.from({ length: ROWS + 1 }, (_, row) => ({ half: halfWidth(row) + 8, y: 30 + row * ROW_HEIGHT }))
const cob = [
  `M${180 - side[0].half} ${side[0].y}`,
  `Q${180 - side[0].half * 0.75} 2 180 2Q${180 + side[0].half * 0.75} 2 ${180 + side[0].half} ${side[0].y}`,
  ...side.map(({ half, y }) => `L${180 + half} ${y}`),
  ...[...side].reverse().map(({ half, y }) => `L${180 - half} ${y}`),
  'Z',
].join('')

const kernels = Array.from({ length: ROWS * ACROSS }, (_, i) => {
  const row = Math.floor(i / ACROSS)
  const column = i % ACROSS
  const half = halfWidth(row)
  const edge = (n: number) => 180 + half * Math.sin(((n / ACROSS - 0.5) * 168 * Math.PI) / 180)
  const x = edge(column)
  // The middle of each row dips slightly, so the ear reads as round.
  const dip = 9 * Math.cos((column / (ACROSS - 1) - 0.5) * Math.PI)
  return {
    x: x + 1.5,
    y: 24 + row * ROW_HEIGHT + dip,
    width: edge(column + 1) - x - 3,
    fill: colors[(row * 5 + column * 3 + ((row * column) % 4)) % colors.length],
  }
})
</script>

<template>
  <svg viewBox="0 0 360 640" aria-hidden="true" focusable="false">
    <path fill="#9c1609" :d="cob" />
    <rect
      v-for="(kernel, i) in kernels"
      :key="i"
      :x="kernel.x"
      :y="kernel.y"
      :width="kernel.width"
      :height="ROW_HEIGHT - 3"
      :rx="Math.min(9, kernel.width / 2)"
      :fill="kernel.fill"
    />
    <g fill="#9c1609">
      <path d="M182 632C70 620 6 500 2 262c44 78 92 128 134 190 34 50 52 108 46 180Z" />
      <path d="M178 632c112-12 176-132 180-370-44 78-92 128-134 190-34 50-52 108-46 180Z" />
    </g>
    <path fill="#c4321a" d="M180 634c-52-44-66-104-46-160 12-34 30-62 46-92 16 30 34 58 46 92 20 56 6 116-46 160Z" />
    <g fill="none" stroke="#f9bf21" stroke-width="4" stroke-linecap="round">
      <path d="M160 596C108 540 58 460 28 348M150 540c-24-46-52-86-84-128" />
      <path d="M200 596c52-56 102-136 132-248M210 540c24-46 52-86 84-128" />
      <path d="M180 610V440M162 580c-12-30-14-58-6-88M198 580c12-30 14-58 6-88" />
    </g>
  </svg>
</template>
