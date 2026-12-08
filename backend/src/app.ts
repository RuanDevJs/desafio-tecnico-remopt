import express, { type Express } from "express";
import database from "./db/database.js";

export const app: Express = express();

app.get("/products", (request, response) => {
  return response.send({ message: "hello world!" })
})
