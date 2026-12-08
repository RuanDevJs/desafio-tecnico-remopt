import express, { type Express } from "express";
import bodyParser from "body-parser";
import productRouter from "./routes/product.route.js";

const app: Express = express();
app.use(bodyParser.json());
app.use("/products", productRouter);

export default app;
