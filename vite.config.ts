import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    target: 'node16',
    outDir: 'dist',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: [
        'commander',
        'iconv-lite',
        'fs',
        'path',
        'child_process',
        'module',
      ],
      output: {
        banner: '#!/usr/bin/env node',
      },
    },
  },
});