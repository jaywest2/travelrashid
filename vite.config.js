import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Многостраничная сборка: новую страницу добавляем сюда (например, tours/samarkand.html).
export default defineConfig({
  server: { port: 5173, host: true },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
      },
    },
  },
});
