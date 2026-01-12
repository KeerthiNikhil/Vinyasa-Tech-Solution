import { Router } from "express";
import { getCategories, createCategory } from "./category.controller";
import { authenticate } from "../../../middleware/auth.middleware";
import { requireAdmin } from "../../../middleware/role.middleware";

const router = Router();

router.get("/", getCategories);
router.post("/", authenticate, requireAdmin, createCategory);

export default router;
