import { Router } from "express";
import { getProducts, createProduct } from "./product.controller";
import { authenticate } from "../../../middleware/auth.middleware";
import { requireAdmin } from "../../../middleware/role.middleware";

const router = Router();

router.get("/", getProducts);
router.post("/", authenticate, requireAdmin, createProduct);

export default router;
