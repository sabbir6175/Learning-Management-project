import { model, Schema } from "mongoose";
import { IProduct } from "./product.interface";
const productSchema = new Schema<IProduct>({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  slug: { type: String, required: true },
  price: { type: Number, required: true },
  review: { type: Number, default: 0 },
});
export const ProductModel = model<IProduct>("product", productSchema);
