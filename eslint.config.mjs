// A small correctness-only gate for the existing native-JS source.
// Generated runtime files are included; no autofix or formatting churn.
export default [
  { ignores: ['node_modules/**', '.venv/**', 'dist/**', '_pages/**', 'coverage/**'] },
  {
    files: ['**/*.js', '**/*.mjs'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    rules: {
      'no-debugger': 'error',
      'no-dupe-keys': 'error',
      'no-duplicate-case': 'error',
      'no-unreachable': 'error',
      'no-unsafe-finally': 'error',
      'no-invalid-regexp': 'error',
    },
  },
];
