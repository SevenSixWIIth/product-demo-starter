import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
import refresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';

// Import names include aliases and relative paths; no custom architecture plugin.
const forbidden = (layers) => [
  'error',
  {
    patterns: [
      {
        group: layers.flatMap((layer) => [
          `@/${layer}`,
          `@/${layer}/**`,
          `**/${layer}`,
          `**/${layer}/**`,
        ]),
        message: '违反工程分层：底层资产不能依赖上层页面或应用。',
      },
    ],
  },
];
export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': hooks, 'react-refresh': refresh },
    rules: {
      ...hooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'error',
        { allowConstantExport: true },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['src/components/**/*.{ts,tsx}', 'src/lib/**/*.ts'],
    rules: {
      'no-restricted-imports': forbidden([
        'app',
        'pages',
        'templates',
        'patterns',
      ]),
    },
  },
  {
    files: ['src/design-system/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': forbidden([
        'app',
        'pages',
        'templates',
        'patterns',
        'components',
      ]),
    },
  },
  prettier,
);
