import express from 'express'
import productRoutes from "./routes/product.routes"
import {request} from "./middlewares/request"


const PORT=3000;
const app=express();

app.use(express.json())
app.use(request);
app.use("/products",productRoutes);

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})