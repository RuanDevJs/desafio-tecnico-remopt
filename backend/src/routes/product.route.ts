import { Router } from "express";
import { create, findAll, findById, remove, update } from "../controllers/product-controller.js";

const productRouter = Router();

productRouter.get("/", findAll);
productRouter.get("/:id", findById);
productRouter.post("/", create);
productRouter.patch("/:id", update);
productRouter.delete("/:id", remove);

export default productRouter;
