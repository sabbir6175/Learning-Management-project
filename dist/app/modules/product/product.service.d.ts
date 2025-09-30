import type { IProduct } from "./product.interface.js";
export declare const ProductService: {
    createProduct: (payload: Partial<IProduct>) => Promise<import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    GetAllProducts: () => Promise<(import("mongoose").Document<unknown, {}, IProduct, {}, {}> & IProduct & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
};
//# sourceMappingURL=product.service.d.ts.map