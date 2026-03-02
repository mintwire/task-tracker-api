import express from "express"
import * as teamController from "../controllers/team.controller.js"
import { protect } from "../middlewares/auth.middleware.js"
import { asyncHandler } from "../utils/asyncHandler.js"

const router = express.Router()

// Apply protect middleware to all routes
router.use(protect)

// Team CRUD
router.post("/", asyncHandler(teamController.createTeam))
router.get("/", asyncHandler(teamController.getAllTeams))
router.get("/my-teams", asyncHandler(teamController.getMyTeams))
router.get("/:id", asyncHandler(teamController.getTeamById))
router.put("/:id", asyncHandler(teamController.updateTeam))
router.delete("/:id", asyncHandler(teamController.deleteTeam))

// Team Member Management
router.post("/:id/members", asyncHandler(teamController.addMember))
router.delete("/:id/members", asyncHandler(teamController.removeMember))

export default router
