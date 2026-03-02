import express from "express"
import * as attachmentController from "../controllers/attachment.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = express.Router({ mergeParams: true })

// Apply protect middleware to all routes
router.use(protect)

// Attachment operations
router.post("/", asyncHandler(attachmentController.uploadAttachment))
router.get("/", asyncHandler(attachmentController.getTaskAttachments))
router.get("/:attachmentId", asyncHandler(attachmentController.getAttachmentById))
router.delete("/:attachmentId", asyncHandler(attachmentController.deleteAttachment))

export default router
