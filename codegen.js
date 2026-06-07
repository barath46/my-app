// eslint-disable-next-line @typescript-eslint/no-require-imports
require('dotenv').config({ path: '.env.local' });

module.exports = {
  overwrite: true,
  schema: `${process.env.EXPO_PUBLIC_API_URL}/graphql`,
  documents: [
    './src/**/*.{ts,tsx,graphql}',
    '!**/node_modules/**',
    '!**/.git/**',
    '!**/.expo/**',
    '!**/android/**',
    '!**/ios/**',
    '!**/dist/**',
    '!**/build/**',
    '!**/coverage/**',
    '!**/generated/**',
  ],
  generates: {
    'src/generated/graphql.ts': {
      plugins: ['typescript', 'typescript-operations'],
    },
  },
};
