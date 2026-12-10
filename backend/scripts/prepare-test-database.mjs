import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { Client } = require("pg");

const databaseName = process.env.DATABASE_NAME ?? "";

if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(databaseName)) {
  console.error("DATABASE_NAME ausente ou inválido para o banco de testes.");
  process.exit(1);
}

const client = new Client({
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: "postgres",
});

await client.connect();

try {
  const existing = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [databaseName]);

  if ((existing.rowCount ?? 0) === 0) {
    await client.query(`CREATE DATABASE ${databaseName}`);
    console.log(`Banco ${databaseName} criado.`);
  }
} finally {
  await client.end();
}
