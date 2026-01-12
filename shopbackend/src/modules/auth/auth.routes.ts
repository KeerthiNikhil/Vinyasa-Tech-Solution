import { Router } from "express";
import { login, register,getMe } from "./auth.controller";
import { authenticate } from "../../middleware/auth.middleware";

const router = Router();

router.get("/me", authenticate, getMe);
router.post("/login", login);
router.post("/register", register);


export default router;
