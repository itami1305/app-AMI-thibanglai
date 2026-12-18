const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  { ignores: ['dist/*', 'node_modules/*', '.expo/*'] },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      // Lỗi phải đi qua src/services/errors.ts.
      'no-console': 'error',
      'no-empty': ['error', { allowEmptyCatch: false }],
      'no-restricted-imports': ['error', { paths: [{ name: 'react-native', importNames: ['Alert'], message: 'Dùng handleError() hoặc toast trong src/services.' }] }],
    },
  },
]);
