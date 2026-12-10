import { Router } from "express";
import { findAll, findById, remove, save, update } from "../controllers/order-controller.js";

const orderRouter = Router();

orderRouter.get("/", findAll);
orderRouter.get("/:id", findById);
orderRouter.post("/", save);
orderRouter.patch("/:id", update);
orderRouter.delete("/:id", remove);

export default orderRouter;
