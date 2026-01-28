
import { Product } from "../models/product.model";


let products:Product[]=[];


export const createProduct=(title:string,price:number):Product=>{
    const product:Product={
        id:Date.now(),
        title,
        price
    };
    products.push(product);
    return product;
}


export const getAllProducts=():Product[]=>{
    return products;
}


export const getProductById=(id:number)=>{
    return products.find(p=>p.id===id)
}


export const updateProduct=(id:number,title?:string,price?:number):Product | null=>{
    const product=products.find(p=>p.id===id);
    if(!product){
        return null;
    }
    if(title!==undefined) product.title=title;
    if(price!==undefined) product.price=price;
    return product;
}


export const deleteProduct=(id:number):boolean=>{
    const index=products.findIndex(p=>p.id===id);
    if(index===-1)
        return false;
    products.splice(index,1);
    return true;
}
