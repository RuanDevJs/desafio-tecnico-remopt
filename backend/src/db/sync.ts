import { database } from "./database.js";
import "../models/index.js";

export async function syncDatabase() {
  try {
    await database.sync({ alter: true });
    console.log("Models sincronizados com sucesso!");
  } catch (error) {
    console.error("Erro ao sincronizar banco:", error);
    throw error;
  }
}
