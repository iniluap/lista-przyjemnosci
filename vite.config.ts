/// <reference types="vitest/config" />

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve'
  },
  test: {
    environment: 'happy-dom'
  },
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true
      },
      manifest: {
        name: 'Lista przyjemności',
        short_name: 'Przyjemności',
        description: 'Małe dawki dopaminy przez cały dzień',
        theme_color: '#ffffff'
      }
    })
  ]
});
