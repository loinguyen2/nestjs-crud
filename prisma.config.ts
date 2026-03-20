import { defineConfig } from '@prisma/internals';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import Database from 'better-sqlite3';
import 'dotenv/config';

export default defineConfig({
  dirname: __dirname,
});
