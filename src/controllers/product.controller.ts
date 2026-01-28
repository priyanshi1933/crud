import { Request, Response } from "express";
import * as service from "../services/product.service";


export const createProduct = (req: Request, res: Response) => {
  const { title, price } = req.body;
  const product = service.createProduct(title, price);
  res.json(product);
};


export const getProducts = (req: Request, res: Response) => {
  const products = service.getAllProducts();
  res.json(products);
};

export const getProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const product = service.getProductById(id);
  if (!product){
      return res.json({ message: "Not Found" });
  } 
  res.json(product);
};

export const updateProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { title, price } = req.body;
  const updated = service.updateProduct(id, title, price);
  if (!updated){
      return res.json({ message: "Not Found" });
  }
  res.json(updated);
};


export const deleteProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const deleted = service.deleteProduct(id);
  if (!deleted){
      return res.json({ message: "Not Found" });
  }
  res.json({ message: "Product Deleted" });
};
