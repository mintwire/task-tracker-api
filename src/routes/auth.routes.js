import express from "express"
import { register, login } from "../controllers/auth.controller.js"
import { getProfile, updateProfile, logout } from "../controllers/user.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = express.Router()

router.post("/register", asyncHandler(register))
router.post("/login", asyncHandler(login))

router.get("/profile", protect, asyncHandler(getProfile))
router.put("/profile", protect, asyncHandler(updateProfile))
router.post("/logout", protect, asyncHandler(logout))

export default router