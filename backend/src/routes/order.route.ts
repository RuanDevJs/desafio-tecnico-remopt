import { Router } from "express";
import { findAll, save } from "../controllers/order-controller.js";

const orderRouter = Router();

orderRouter.get("/", findAll);
orderRouter.post("/", save);

export default orderRouter;
