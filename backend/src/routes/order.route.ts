import { Router } from "express";
import { save } from "../controllers/order-controller.js";

const orderRouter = Router();
orderRouter.post("/", save)

export default orderRouter;
