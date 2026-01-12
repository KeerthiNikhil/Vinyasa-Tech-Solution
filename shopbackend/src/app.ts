import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes";
import categoryRoutes from "./modules/auth/categories/category.routes";
import productRoutes from "./modules/auth/products/product.routes";


const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);

app.get("/", (_req, res) => {
  res.send("ShopHub Backend Running 🚀");
});

export default app;
