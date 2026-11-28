import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'

export default defineConfig({
  plugins: [solid({ start: true, extensions: ['.tsx'] })],
  server: {
    port: 3000
  }
})
