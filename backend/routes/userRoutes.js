import { Router } from "express";
import { registerUser, authUser, getProfile } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();
router.post("/register", registerUser);
router.post("/login", authUser);
router.get("/profile", protect, getProfile);

export default router;