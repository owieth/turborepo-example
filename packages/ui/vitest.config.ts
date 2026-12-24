import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    coverage: {
      include: ['components/**/*.tsx', 'lib/**/*.ts'],
      reporter: ['text', 'lcovonly'],
    },
  },
});
