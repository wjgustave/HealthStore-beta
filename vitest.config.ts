import { defineConfig } from 'vitest/config'
import { resolve } from 'node:path'

export default defineConfig({
  test: {
    include: ['lib/**/__tests__/**/*.test.ts', 'tests/design-system/**/*.test.ts', 'tests/design-system/**/*.test.tsx'],
    exclude: ['archive/**'],
    environment: 'node',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, '.'),
    },
  },
})
