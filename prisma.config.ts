import { defineConfig } from '@prisma/config';

export default defineConfig({
  datasource: {
    // Ensure this path is correct relative to the root
    url: 'file:./prisma/dev.db',
  },
});