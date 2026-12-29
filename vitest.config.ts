import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: [
        'src/lib/utils.ts',
        'src/lib/cache.ts',
        'src/lib/error-utils.ts',
        'src/lib/opportunity-score.ts',
        'src/lib/card-profit.ts',
        'src/lib/card-profit-pulse.ts',
        'src/lib/market-insights.ts',
        'src/lib/ebay-challenge.ts',
        'src/lib/card-fields.ts',
        'src/lib/supabase/compat.ts',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
