import express from "express"
import * as taskController from "../controllers/task.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = express.Router()

// Apply protect middleware to all routes
router.use(protect)

// Task CRUD
router.post("/", asyncHandler(taskController.createTask))
router.get("/", asyncHandler(taskController.getTasks))
router.get("/my-tasks", asyncHandler(taskController.getMyTasks))
router.get("/:id", asyncHandler(taskController.getTaskById))
router.put("/:id", asyncHandler(taskController.updateTask))
router.delete("/:id", asyncHandler(taskController.deleteTask))

// Task Actions
router.put("/:id/assign", asyncHandler(taskController.assignTask))
router.put("/:id/complete", asyncHandler(taskController.markTaskComplete))

export default router
