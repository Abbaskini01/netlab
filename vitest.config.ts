import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    __TOKENS_CSS__: JSON.stringify(
      fs.readFileSync(path.resolve(import.meta.dirname, 'src/ui/tokens.css'), 'utf8'),
    ),
  },
  test: {
    projects: [
      {
        test: {
          name: 'engine-and-protocols',
          environment: 'node',
          include: ['src/engine/**/*.test.ts', 'src/protocols/**/*.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'ui-and-app',
          environment: 'jsdom',
          setupFiles: ['src/tests/setup.ts'],
          include: ['src/{app,features,renderer,ui,state,content}/**/*.test.{ts,tsx}'],
        },
      },
    ],
  },
});
