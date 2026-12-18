import solid from '@solidjs/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [solid({ start: true, extensions: ['.tsx'] })],
  server: {
    port: 3000
  }
})
