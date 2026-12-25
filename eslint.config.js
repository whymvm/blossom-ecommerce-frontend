import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'catalyst-ui-kit']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // Only arrow functions: `const name = () => {}`. The methods of a class are fine.
      'no-restricted-syntax': [
        'error',
        {
          selector: 'FunctionDeclaration, :not(MethodDefinition) > FunctionExpression',
          message: 'Use an arrow function: const name = () => {}',
        },
      ],
    },
  },
  // Imports go one way: shared code -> features -> app.
  {
    files: ['src/{components,hooks,lib,types,utils}/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['**/features/**', '**/app/**'], message: 'Shared code cannot import from features or app.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['**/app/**'], message: 'A feature cannot import from app.' },
            {
              group: ['**/features/**', '../../**'],
              message: 'A feature cannot import another feature. Inside a feature, use "./" or "../".',
            },
          ],
        },
      ],
    },
  },
])
