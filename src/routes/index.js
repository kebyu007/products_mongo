import { Router } from "express";
import productRouter from "./product.router.js";
import categoryRouter from "./category.router.js";

const apiRouter = Router();

apiRouter.use("/products", productRouter).use("/categories", categoryRouter);

export default apiRouter;
