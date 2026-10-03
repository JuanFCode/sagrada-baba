import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node prisma/seed.js",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
    // Solo para `prisma migrate dev` en local (npx prisma dev expone uno).
    shadowDatabaseUrl: process.env["SHADOW_DATABASE_URL"],
  },
});
