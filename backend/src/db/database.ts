import { Sequelize } from "sequelize";
import { dotenv } from "../config/dotenv.js";

function logging(ENV: typeof dotenv.NODE_ENV) {
  if (ENV === "dev") return true;
  if (ENV === "test") return false;
  if (ENV === "prod") return true;
}

export const database = new Sequelize({
  dialect: "postgres",
  host: dotenv.DATABASE_HOST,
  username: dotenv.DATABASE_USERNAME,
  password: dotenv.DATABASE_PASSWORD,
  database: dotenv.DATABASE_NAME,
  port: Number(dotenv.DATABASE_PORT),
  logging: () => logging(dotenv.NODE_ENV)
});

try {
  await database.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}
