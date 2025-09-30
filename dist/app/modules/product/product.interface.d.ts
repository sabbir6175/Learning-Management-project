import type { Types } from "mongoose";
export interface IProduct {
    _id: Types.ObjectId;
    productId: string;
    name: string;
    description: string;
    slug: string;
    price: number;
    review: number;
}
//# sourceMappingURL=product.interface.d.ts.map