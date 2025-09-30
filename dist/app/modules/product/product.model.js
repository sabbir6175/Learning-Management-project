import { model, Schema } from "mongoose";
const productSchema = new Schema({
    productId: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    slug: { type: String, required: true },
    price: { type: Number, required: true },
    review: { type: Number, default: 0 },
});
export const ProductModel = model("product", productSchema);
//# sourceMappingURL=product.model.js.map