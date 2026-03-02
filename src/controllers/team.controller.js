import * as teamService from "../services/team.service.js"

export const createTeam = async (req, res) => {
  const { name, description } = req.body

  if (!name) {
    return res.status(400).json({ message: "Team name is required" })
  }

  const team = await teamService.createTeam({
    name,
    description,
    createdBy: req.user._id
  })

  res.status(201).json({ message: "Team created successfully", team })
}

export const getTeamById = async (req, res) => {
  const team = await teamService.getTeamById(req.params.id)
  
  if (!team) {
    return res.status(404).json({ message: "Team not found" })
  }

  res.json(team)
}

export const getAllTeams = async (req, res) => {
  const teams = await teamService.getAllTeams()
  res.json({ total: teams.length, teams })
}

export const getMyTeams = async (req, res) => {
  const teams = await teamService.getUserTeams(req.user._id)
  res.json({ total: teams.length, teams })
}

export const updateTeam = async (req, res) => {
  const team = await teamService.getTeamById(req.params.id)
  
  if (!team) {
    return res.status(404).json({ message: "Team not found" })
  }

  // Check authorization (only admin can update)
  const isAdmin = team.members.some(
    m => m.user._id.toString() === req.user._id.toString() && m.role === "admin"
  )

  if (!isAdmin) {
    return res.status(403).json({ message: "Not authorized to update this team" })
  }

  const updatedTeam = await teamService.updateTeam(req.params.id, req.body)
  res.json({ message: "Team updated successfully", team: updatedTeam })
}

export const deleteTeam = async (req, res) => {
  const team = await teamService.getTeamById(req.params.id)
  
  if (!team) {
    return res.status(404).json({ message: "Team not found" })
  }

  // Check authorization (only admin can delete)
  const isAdmin = team.members.some(
    m => m.user._id.toString() === req.user._id.toString() && m.role === "admin"
  )

  if (!isAdmin) {
    return res.status(403).json({ message: "Not authorized to delete this team" })
  }

  await teamService.deleteTeam(req.params.id)
  res.json({ message: "Team deleted successfully" })
}

export const addMember = async (req, res) => {
  const { userId } = req.body

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" })
  }

  const team = await teamService.getTeamById(req.params.id)
  
  if (!team) {
    return res.status(404).json({ message: "Team not found" })
  }

  try {
    const updatedTeam = await teamService.addMemberToTeam(req.params.id, userId)
    res.json({ message: "Member added to team", team: updatedTeam })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const removeMember = async (req, res) => {
  const { userId } = req.body

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" })
  }

  const team = await teamService.getTeamById(req.params.id)
  
  if (!team) {
    return res.status(404).json({ message: "Team not found" })
  }

  const updatedTeam = await teamService.removeMemberFromTeam(req.params.id, userId)
  res.json({ message: "Member removed from team", team: updatedTeam })
}
