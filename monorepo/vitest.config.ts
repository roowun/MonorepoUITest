import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ['./apps/lumo/src/test-setup.ts'],
    environment: 'jsdom', // Provide a browser-like environment
  },
});
