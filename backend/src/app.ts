import express, { type Express } from "express";
import "./models/index.js";

export const app: Express = express();

app.get("/products", (request, response) => {
  return response.send({ message: "hello world!" })
})
