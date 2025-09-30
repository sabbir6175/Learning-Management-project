import express, { type Request, type Response } from 'express'

import cors from "cors"
import { productRouter } from './app/modules/product/product.routes'


const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/product', productRouter)

app.get('/', (req: Request, res:Response) => {
  res.send('Hello World!')
})

export default app;

