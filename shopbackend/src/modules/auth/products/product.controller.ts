import { Request, Response } from "express";
import { prisma } from "../../../prisma/prisma";

export const getProducts = async (_req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      include: { category: true }
    });
    res.json(products);
  } catch {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock, images, categoryId } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        stock,
        images,
        categoryId
      }
    });

    res.status(201).json(product);
  } catch {
    res.status(500).json({ message: "Failed to create product" });
  }
};
