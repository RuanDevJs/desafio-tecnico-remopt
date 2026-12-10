import { dotenv } from "./config/dotenv.js";
import { syncDatabase } from "./db/sync.js";

import app from "./app.js";
import { ConnectionError } from "sequelize";

import "./models/index.js";

async function startServer() {
  const SERVER_PORT = Number(dotenv.SERVER_PORT);
  try {
    await syncDatabase();
    app.listen(SERVER_PORT, dotenv.SERVER_HOST, () => {
      console.log(`Server is listening at http://${dotenv.SERVER_HOST}:${SERVER_PORT}`);
    });
  } catch (error) {
    if (error instanceof ConnectionError) {
      console.error("### Erro ao conectar backend ao banco de dados! ###", error.message);
    }
  }
}

startServer();
