<script setup lang="ts">
import { t } from '../shared/i18n'
import type { Photo } from './content'

defineProps<{ photo: Photo; eager?: boolean }>()
</script>

<template>
  <picture>
    <source media="(max-width: 699px)" :srcset="photo.small" type="image/avif" />
    <img
      :src="photo.large"
      :alt="t(photo.alt)"
      :width="photo.width"
      :height="photo.height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    />
  </picture>
</template>
