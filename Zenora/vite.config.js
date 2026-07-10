import { cpSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

function copyStaticAssets() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const distDir = resolve(rootDir, 'dist');
      const copies = [
        ['js', 'js'],
        ['css', 'css'],
        ['components', 'components'],
        ['assets', 'assets'],
      ];

      for (const [from, to] of copies) {
        cpSync(resolve(rootDir, from), resolve(distDir, to), { recursive: true });
      }

      const favicon = resolve(rootDir, 'favicon.ico');
      if (existsSync(favicon)) {
        cpSync(favicon, resolve(distDir, 'favicon.ico'));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyStaticAssets()],
  server: {
    port: 5173,
    open: '/contact.html',
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        index: resolve(rootDir, 'index.html'),
        about: resolve(rootDir, 'about.html'),
        products: resolve(rootDir, 'products.html'),
        manufacturing: resolve(rootDir, 'manufacturing.html'),
        contact: resolve(rootDir, 'contact.html'),
      },
    },
  },
});
