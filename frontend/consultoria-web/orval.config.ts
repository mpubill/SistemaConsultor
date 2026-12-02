import { defineConfig } from 'orval';

export default defineConfig({
  consultoria: {
    input: {
      target: 'https://localhost:7116/openapi/v1.json',
    },

    output: {
      mode: 'tags-split',

      target: './src/shared/api/generated/endpoints',

      schemas: './src/shared/api/generated/model',

      client: 'react-query',

      httpClient: 'fetch',

      clean: true,

      formatter: 'prettier',

      indexFiles: true,

      tagsSplitDeduplication: true,

      override: {
        mutator: {
          path: './src/shared/api/http/apiClient.ts',

          name: 'apiClient',
        },

        query: {
          signal: true,
        },
      },
    },
  },
});
