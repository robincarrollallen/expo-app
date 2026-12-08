// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'dist-ssr/**', 'dist-csr/**'],
  },
  {
    files: ['src/{app,components,features,widgets}/**/*.{js,jsx,ts,tsx}'],
    rules: {
      'import/no-restricted-paths': [
        'error',
        {
          basePath: __dirname,
          zones: [
            {
              target: ['./src/components', './src/features', './src/widgets'],
              from: './src/app',
              message: 'Route entries import features. Pass route data and actions through props.',
            },
            {
              target: './src/app',
              from: [
                './src/components',
                './src/widgets',
                './src/stores',
                './src/i18n',
                './src/hooks/use-translations.ts',
              ],
              message: 'Import the screen or layout from its matching feature module.',
            },
            {
              target: ['./src/components', './src/widgets'],
              from: './src/features',
              message: 'Features assemble widgets and controls. Pass feature data through props.',
            },
            {
              target: './src/components',
              from: ['./src/widgets', './src/stores', './src/i18n', './src/hooks/use-translations.ts'],
              message: 'Compose reusable controls in widgets and pass app state and translations through props.',
            },
          ],
        },
      ],
    },
  },
]);
