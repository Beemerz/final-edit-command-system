import "dotenv/config";
// prisma.config.ts

import { defineConfig } from 'prisma/config';

export default defineConfig({
  // Tell Prisma how to run your seed script.
  migrations: {
    seed: 'ts-node prisma/seed.ts',  // If you use JS seeds, change to 'node prisma/seed.js'
  },
});
