import { Sequelize } from "sequelize";
import { dotenv } from "../config/dotenv.js";

const database = new Sequelize({
  dialect: "postgres",
  username: dotenv.DATABASE_USERNAME,
  password: dotenv.DATABASE_PASSWORD,
  database: dotenv.DATABASE_NAME,
  port: Number(dotenv.DATABASE_PORT)
})

try {
  await database.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

export default database;
