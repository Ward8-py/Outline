import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import { config } from "dotenv";
import { definePrismaConfig } from "prisma/config";

config({ path: [".env.local", ".env"], quiet: true });

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./prisma/models/**/*.prisma",
    output: "./src/prisma",
    db: {
      connection: process.env.DATABASE_URL,
    },
  }),
});
