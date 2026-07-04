/**
 * Commitlint config.
 * Format: [Type] short description
 * Example: [Feat] add product detail page
 *
 * Allowed types: Feat, Fix, Hotfix, Refactor, Style, Docs, Test, Chore, Perf, DB, CI, Revert
 */

const ALLOWED_TYPES = [
  'Feat',
  'Fix',
  'Hotfix',
  'Refactor',
  'Style',
  'Docs',
  'Test',
  'Chore',
  'Perf',
  'DB',
  'CI',
  'Revert',
]

const TYPE_PATTERN = `\\[(${ALLOWED_TYPES.join('|')})\\]`
const HEADER_PATTERN = new RegExp(`^${TYPE_PATTERN} .{3,80}$`)

/** @type {import('@commitlint/types').UserConfig} */
const config = {
  parserPreset: {
    parserOpts: {
      headerPattern: new RegExp(`^${TYPE_PATTERN} (.+)$`),
      headerCorrespondence: ['type', 'subject'],
    },
  },
  rules: {
    'header-pattern': [2, 'always'],
    'header-max-length': [2, 'always', 80],
    'subject-empty': [2, 'never'],
  },
  plugins: [
    {
      rules: {
        'header-pattern': ({ header }) => {
          if (!header) {
            return [false, 'commit header is required']
          }
          if (!HEADER_PATTERN.test(header)) {
            return [
              false,
              `header must match "[Type] short description". Allowed types: ${ALLOWED_TYPES.join(', ')}`,
            ]
          }
          return [true]
        },
      },
    },
  ],
}

export default config
