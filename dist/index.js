import express, {} from 'express';
dotenv.config();
import cors from "cors";
import dotenv from "dotenv";
import { productRouter } from './app/modules/product/product.routes.js';
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/v9/product', productRouter);
app.get('/', (req, res) => {
    res.send('Hello World!');
});
export default app;
//# sourceMappingURL=index.js.map