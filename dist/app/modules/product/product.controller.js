import { ProductService } from "./product.service.js";
const createProduct = async (req, res) => {
    const product = await ProductService.createProduct(req.body);
    res.status(201).json({
        statusCode: 201,
        success: true,
        message: 'Product created successfully',
        data: product,
    });
};
//get all product 
const GetAllProducts = async (req, res) => {
    const products = await ProductService.GetAllProducts();
    res.status(200).json({
        statuscode: 200,
        success: true,
        message: 'get all product Successfully',
        data: products,
    });
};
export const ProductController = {
    createProduct,
    GetAllProducts
};
//# sourceMappingURL=product.controller.js.map