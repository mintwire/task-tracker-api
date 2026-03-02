import express from "express"
import * as commentController from "../controllers/comment.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = express.Router({ mergeParams: true })

// Apply protect middleware to all routes
router.use(protect)

// Comment CRUD
router.post("/", asyncHandler(commentController.createComment))
router.get("/", asyncHandler(commentController.getTaskComments))
router.put("/:commentId", asyncHandler(commentController.updateComment))
router.delete("/:commentId", asyncHandler(commentController.deleteComment))

// Comment Actions
router.post("/:commentId/like", asyncHandler(commentController.likeComment))
router.delete("/:commentId/like", asyncHandler(commentController.unlikeComment))

export default router
