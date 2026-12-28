import tseslint from 'typescript-eslint';
import { configs as seyfert } from '@slipher/eslint-plugin';
export default tseslint.config(
  { ignores: ['src/gql/**', 'dist/**'] },
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: { parserOptions: { projectService: true } },
  },
  ...seyfert.recommended,
);
