import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "../controllers/product.controller.js";
import { CreateProductSchema } from "../schemas/product/create-product.schema.js";
import { ValidateBodyMiddleware } from "../middleware/validate-boy.middleware.js";

const productRouter = Router();

productRouter
  .get("/", getAllProducts)
  .post("/", ValidateBodyMiddleware(CreateProductSchema), createProduct)
  .put("/:id", updateProduct)
  .delete("/:id", deleteProduct);

export default productRouter;
