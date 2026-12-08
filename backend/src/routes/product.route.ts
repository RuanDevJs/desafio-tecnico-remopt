import { Router } from "express";
import { create, findAll, findById, update } from "../controllers/product-controller.js";

const productRouter = Router();

productRouter.get("/", findAll);
productRouter.get("/:id", findById);
productRouter.post("/", create);
productRouter.patch("/:id", update);

export default productRouter;
