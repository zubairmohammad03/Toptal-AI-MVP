import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import path from 'path';

// Load .env regardless of build dir (works when compiled to dist/)
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Fail fast if required envs are missing
const required = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASS'] as const;
for (const k of required) {
  if (!process.env[k] || process.env[k]!.trim() === '') {
    throw new Error(`❌ Missing ${k} in .env (server/.env).`);
  }
}

// Coerce to correct types
const host = process.env.DB_HOST!;
const port = Number(process.env.DB_PORT!);
const database = process.env.DB_NAME!;
const username = process.env.DB_USER!;
// 👇 Guaranteed string (not undefined/null). Template-literal coerces to string.
const password = `${process.env.DB_PASS!}`;

const sequelize = new Sequelize({
  dialect: 'postgres',
  host,
  port,
  username,
  password,
  database,
  logging: false,
});

export default sequelize;
