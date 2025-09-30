import { IProduct } from "./product.interface";
import { ProductModel } from "./product.model";


const createProduct = async (payload:Partial<IProduct>)=>{
    const product=await ProductModel.create(payload);

    return product
}

const GetAllProducts = async ()=>{
    const allProducts = await ProductModel.find()
    return allProducts
}

const singleProduct = async(productId:string)=>{
    const product = await ProductModel.findById(productId)
    return product
}
export const ProductService = {
    createProduct,
    GetAllProducts,
    singleProduct
}