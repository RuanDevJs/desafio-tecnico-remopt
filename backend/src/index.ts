import { dotenv } from "./config/dotenv.js";
import { seedProducts } from "./db/seed.js";
import { syncDatabase } from "./db/sync.js";
import app from "./app.js";
import "./models/index.js";

function logStartupFailure(error: unknown) {
  console.error("Falha ao subir a API. O processo será encerrado.");
  console.error(error);
}

async function startServer() {
  const SERVER_PORT = Number(dotenv.SERVER_PORT);

  try {
    await syncDatabase();
    await seedProducts();

    const server = app.listen(SERVER_PORT, dotenv.SERVER_HOST, () => {
      console.log(`Server is listening at http://${dotenv.SERVER_HOST}:${SERVER_PORT}`);
    });

    server.on("error", (error) => {
      logStartupFailure(error);
      process.exit(1);
    });
  } catch (error) {
    logStartupFailure(error);
    process.exit(1);
  }
}

startServer();
