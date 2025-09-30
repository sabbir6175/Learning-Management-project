import { ProductModel } from "./product.model.js";
const createProduct = async (payload) => {
    const product = await ProductModel.create(payload);
    return product;
};
const GetAllProducts = async () => {
    const allProducts = await ProductModel.find();
    return allProducts;
};
export const ProductService = {
    createProduct,
    GetAllProducts
};
//# sourceMappingURL=product.service.js.map