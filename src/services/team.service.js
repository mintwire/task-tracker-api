import Team from "../models/team.model.js"
import User from "../models/user.model.js"

export const createTeam = async (teamData) => {
  const team = await Team.create({
    name: teamData.name,
    description: teamData.description,
    createdBy: teamData.createdBy,
    members: [
      {
        user: teamData.createdBy,
        role: "admin"
      }
    ]
  })

  // Add team to user's teams
  await User.findByIdAndUpdate(
    teamData.createdBy,
    { $push: { teams: team._id } }
  )

  return team.populate("members.user", "name email")
}

export const getTeamById = async (teamId) => {
  return await Team.findById(teamId)
    .populate("members.user", "name email")
    .populate("createdBy", "name email")
    .populate({
      path: "tasks",
      select: "title status dueDate"
    })
}

export const getAllTeams = async () => {
  return await Team.find()
    .populate("members.user", "name email")
    .populate("createdBy", "name email")
}

export const getUserTeams = async (userId) => {
  return await Team.find({ "members.user": userId })
    .populate("members.user", "name email")
    .populate("createdBy", "name email")
}

export const addMemberToTeam = async (teamId, userId) => {
  const team = await Team.findById(teamId)
  
  // Check if user already exists
  const userExists = team.members.some(m => m.user.toString() === userId)
  if (userExists) {
    throw new Error("User is already a member of this team")
  }

  team.members.push({ user: userId, role: "member" })
  await team.save()

  // Add team to user's teams
  await User.findByIdAndUpdate(
    userId,
    { $push: { teams: teamId } }
  )

  return team.populate("members.user", "name email")
}

export const removeMemberFromTeam = async (teamId, userId) => {
  const team = await Team.findById(teamId)
  team.members = team.members.filter(m => m.user.toString() !== userId)
  await team.save()

  // Remove team from user's teams
  await User.findByIdAndUpdate(
    userId,
    { $pull: { teams: teamId } }
  )

  return team.populate("members.user", "name email")
}

export const updateTeam = async (teamId, updateData) => {
  const team = await Team.findByIdAndUpdate(teamId, updateData, { new: true })
  return team.populate("members.user", "name email")
}

export const deleteTeam = async (teamId) => {
  return await Team.findByIdAndDelete(teamId)
}
