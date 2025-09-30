import { Router } from "express";
import { ProductController } from "./product.controller.js";
const router = Router();
router.post('/create-product', ProductController.createProduct);
router.get('/all-product', ProductController.GetAllProducts);
export const productRouter = router;
//# sourceMappingURL=product.routes.js.map