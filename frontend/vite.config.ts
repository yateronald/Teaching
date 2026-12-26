import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Locked lessons (free account, Premium) are served as outlines only: see the file.
import learnAccess from './scripts/vite-learn-access.mjs'
// How many courses, lessons, films: counted at build, the home page does not download the catalogue.
import learnCounts from './scripts/vite-learn-counts.mjs'
import copyPublicWithoutLearnMedia from './scripts/vite-public-copy.mjs'
// Hindi and Punjabi, read on top of the English pages: see the file.
import locale from './scripts/vite-locale.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [learnAccess(), learnCounts(), react(), locale(), copyPublicWithoutLearnMedia()],
  server: {
    // Tens of thousands of recordings, and the voices kept between two runs: watching them blocks the
    // development site for minutes. After new recordings, restart `npm run dev` to hear them.
    watch: { ignored: ['**/public/learn/audio/**', '**/.cache/**'] },
  },
  build: {
    copyPublicDir: false,
  },
})
