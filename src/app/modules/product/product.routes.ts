import { Router } from "express";
import { ProductController } from "./product.controller";

const router = Router();

router.post('/create-product', ProductController.createProduct)
router.get('/all-product', ProductController.GetAllProducts)
router.get('/:id', ProductController.GetSingleProduct)

export const productRouter = router;