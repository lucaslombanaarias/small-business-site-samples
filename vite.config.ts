import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/small-business-site-samples/',
  plugins: [vue()],
  input: {
    main: 'index.html',
    restaurant: 'restaurant/index.html',
    barber: 'barber/index.html',
    landscaper: 'landscaper/index.html',
  },
})
