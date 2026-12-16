import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' zorgt dat de build werkt op elk pad,
// dus ook op https://<gebruiker>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [vue()],
})
