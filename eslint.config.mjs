import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier'

const NO_EMOJI_REGEX = String.raw`[\u{1F300}-\u{1FAFF}\u{1F600}-\u{1F64F}\u{2700}-\u{27BF}\u{2600}-\u{26FF}]`

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: `Literal[value=/${NO_EMOJI_REGEX}/u]`,
          message: 'Emoji are not allowed in source code (project standard).',
        },
        {
          selector: `TemplateElement[value.raw=/${NO_EMOJI_REGEX}/u]`,
          message: 'Emoji are not allowed in source code (project standard).',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'node_modules/**',
    '.claude/**',
    '.agents/**',
  ]),
])

export default eslintConfig
