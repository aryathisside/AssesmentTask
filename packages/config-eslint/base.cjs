module.exports = {
  env: { es2022: true, node: true, browser: true },
  ignorePatterns: ['dist/**', 'node_modules/**', 'coverage/**'],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended'
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }]
  }
};
