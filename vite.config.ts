import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        solucoes: resolve(import.meta.dirname, 'src/pages/solucoes.html'),
        conhecaTecnico: resolve(import.meta.dirname, 'src/pages/conheca-o-tecnico.html')
      }
    }
  }
});
