import { Request, Response } from "express";
import { prisma } from "../../../prisma/prisma";



export const getCategories = async (_req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany();
    res.json(categories);
  } catch {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, description, image } = req.body;

    const category = await prisma.category.create({
      data: { name, description, image }
    });

    res.status(201).json(category);
  } catch {
    res.status(500).json({ message: "Failed to create category" });
  }
};
