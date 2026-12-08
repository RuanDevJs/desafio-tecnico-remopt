import "dotenv/config"

import { app } from "./app.js";
import { dotenv } from "./config/dotenv.js";
import { syncDatabase } from "./db/sync.js";
import { ConnectionError } from "sequelize";
import { ZodError } from "zod";

async function startServer() {
  try {
    await syncDatabase();
    app.listen(5150, "localhost", () => {
      console.log(`Server is listening at http://${dotenv.SERVER_HOST}:${dotenv.SERVER_PORT}`);
    });
  } catch (error) {
    if (error instanceof ConnectionError) {
      console.error("### Erro ao conectar backend ao banco de dados! ###", error.message);
    }
  }

}

startServer();
