import "./models/index.js";
import express, { type Express } from "express";
import cors from "cors";
import bodyParser from "body-parser";
import orderRouter from "./routes/order.route.js";
import productRouter from "./routes/product.route.js";

const app: Express = express();
app.use(cors())
app.use(bodyParser.json());
app.use("/products", productRouter);
app.use("/orders", orderRouter);

export default app;
