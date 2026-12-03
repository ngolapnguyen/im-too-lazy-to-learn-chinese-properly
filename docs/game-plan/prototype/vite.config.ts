import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        // Phaser lands in its own lazy chunk because PhaserHost imports it dynamically.
        manualChunks(id) {
          if (id.includes('node_modules/phaser')) return 'phaser'
          return undefined
        },
      },
    },
  },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
})
