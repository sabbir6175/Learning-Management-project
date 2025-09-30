import type { Request, Response } from "express";
import { ProductService } from "./product.service";

const createProduct = async (req: Request, res: Response)=>{
    const product = await ProductService.createProduct(req.body);
    res.status(201).json({
        statusCode:201,
        success: true,
        message: 'Product created successfully',
        data:product,
    })
}
//get all product 
const  GetAllProducts =async(req:Request, res:Response)=>{
    const products = await ProductService.GetAllProducts();
    res.status(200).json({
        statuscode: 200,
        success: true,
        message: 'get all product Successfully',
        data:products,
    })
}
//single product by id
const GetSingleProduct = async(req:Request, res:Response)=>{
    const productId= req.params.id
    console.log(productId);
    
    const product = await ProductService.singleProduct(productId)
     res.status(200).json({
        statuscode: 200,
        success: true,
        message: 'get single product Successfully',
        data:product,
    })
}

export const ProductController ={
    createProduct,
    GetAllProducts,
    GetSingleProduct
}