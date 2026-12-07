import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Locked lessons (free account, Premium) are served as outlines only: see the file.
import learnAccess from './scripts/vite-learn-access.mjs'
import copyPublicWithoutLearnMedia from './scripts/vite-public-copy.mjs'
// Hindi and Punjabi, read on top of the English pages: see the file.
import locale from './scripts/vite-locale.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [learnAccess(), react(), locale(), copyPublicWithoutLearnMedia()],
  build: {
    copyPublicDir: false,
  },
})
