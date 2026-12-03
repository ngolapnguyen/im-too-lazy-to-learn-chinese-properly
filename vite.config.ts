import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('curriculum/generated/hsk1-bundle')) return 'hsk1-curriculum'
          if (id.includes('audioManifest.json')) return 'audio-manifest'
          if (id.includes('strokes-bundle.json')) return 'hanzi-strokes'
          if (id.includes('hsk30-l1-words.json')) return 'hsk-lexicon'
          if (id.includes('node_modules/phaser')) return 'phaser'
          if (id.includes('node_modules/framer-motion')) return 'motion'
          if (id.includes('/src/screens/')) return 'screens'
          if (id.includes('/src/components/nodes/')) return 'game-nodes'
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.{test,spec}.ts', 'src/**/*.flow.test.ts'],
    setupFiles: ['src/vitest.setup.ts'],
  },
})