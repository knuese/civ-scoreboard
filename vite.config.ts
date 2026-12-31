import solid from '@solidjs/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [solid({ start: true, extensions: ['.tsx'] })],
  base: '/civ-scoreboard/',
  server: {
    port: 3000
  }
})
