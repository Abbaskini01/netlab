import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import boundaries from 'eslint-plugin-boundaries';
import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage', 'playwright-report'] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'engine', pattern: 'src/engine/*' },
        { type: 'protocols', pattern: 'src/protocols/*' },
        { type: 'renderer', pattern: 'src/renderer/*' },
        { type: 'features', pattern: 'src/features/*' },
        { type: 'content', pattern: 'src/content/*' },
        { type: 'ui', pattern: 'src/ui/*' },
        { type: 'state', pattern: 'src/state/*' },
        { type: 'app', pattern: 'src/app/*' },
        { type: 'tests', pattern: 'src/tests/*' },
      ],
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'error',
      'no-console': 'error',
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'engine', allow: ['engine'] },
            { from: 'protocols', allow: ['engine', 'protocols'] },
            { from: 'renderer', allow: ['engine', 'renderer'] },
            { from: 'content', allow: ['content'] },
            { from: 'ui', allow: ['ui'] },
            { from: 'state', allow: ['state'] },
            {
              from: 'features',
              allow: ['renderer', 'ui', 'state', 'engine', 'content', 'features'],
            },
            {
              from: 'app',
              allow: [
                'app',
                'features',
                'renderer',
                'ui',
                'state',
                'engine',
                'content',
                'protocols',
              ],
            },
            {
              from: 'tests',
              allow: [
                'tests',
                'app',
                'features',
                'renderer',
                'ui',
                'state',
                'engine',
                'content',
                'protocols',
              ],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/engine/**/*.{ts,tsx}', 'src/protocols/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react', message: 'Engine and protocols must not import React.' },
            { name: 'react-dom', message: 'Engine and protocols must not import React DOM.' },
            { name: 'react-router', message: 'Engine and protocols must not import React Router.' },
            { name: 'zustand', message: 'Engine and protocols must not import Zustand.' },
          ],
          patterns: [
            {
              group: [
                '**/renderer/**',
                '**/features/**',
                '**/ui/**',
                '**/state/**',
                '**/content/**',
                '**/app/**',
              ],
              message: 'Engine and protocols must not import UI, state, content, or app layers.',
            },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        {
          name: 'window',
          message: 'Engine and protocols must not access window.',
        },
        {
          name: 'document',
          message: 'Engine and protocols must not access document.',
        },
        {
          name: 'localStorage',
          message: 'Engine and protocols must not access localStorage.',
        },
      ],
      'no-restricted-properties': [
        'error',
        {
          object: 'Date',
          property: 'now',
          message: 'Use scheduler virtual time instead of Date.now() (AGENT_RULES rule 6).',
        },
        {
          object: 'Math',
          property: 'random',
          message: 'Use seeded random generator instead of Math.random() (AGENT_RULES rule 6).',
        },
      ],
    },
  },
  eslintConfigPrettier,
);
