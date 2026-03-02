import Task from "../models/task.model.js"

export const createTask = async (taskData) => {
  const task = await Task.create(taskData)
  return task.populate(["createdBy", "assignedTo"])
}

export const getAllTasks = async (filters = {}) => {
  const query = Task.find()
  
  if (filters.status) query.where("status").equals(filters.status)
  if (filters.priority) query.where("priority").equals(filters.priority)
  if (filters.team) query.where("team").equals(filters.team)
  if (filters.assignedTo) query.where("assignedTo").equals(filters.assignedTo)
  if (filters.createdBy) query.where("createdBy").equals(filters.createdBy)
  if (filters.search) {
    query.or([
      { title: { $regex: filters.search, $options: "i" } },
      { description: { $regex: filters.search, $options: "i" } }
    ])
  }
  
  if (filters.sort) {
    const sortField = filters.sort.startsWith("-") ? filters.sort.slice(1) : filters.sort
    const sortOrder = filters.sort.startsWith("-") ? -1 : 1
    query.sort({ [sortField]: sortOrder })
  } else {
    query.sort({ createdAt: -1 })
  }

  const tasks = await query
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email")
    .populate("team", "name")
    .exec()
  
  return tasks
}

export const getTaskById = async (taskId) => {
  return await Task.findById(taskId)
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email")
    .populate("team", "name")
    .populate({
      path: "comments",
      populate: { path: "author", select: "name email" }
    })
    .populate({
      path: "attachments",
      populate: { path: "uploadedBy", select: "name email" }
    })
}

export const updateTask = async (taskId, updateData) => {
  const task = await Task.findByIdAndUpdate(taskId, updateData, { new: true })
  return task.populate(["createdBy", "assignedTo", "team"])
}

export const deleteTask = async (taskId) => {
  return await Task.findByIdAndDelete(taskId)
}

export const assignTask = async (taskId, userId) => {
  const task = await Task.findByIdAndUpdate(
    taskId,
    { assignedTo: userId },
    { new: true }
  )
  return task.populate(["createdBy", "assignedTo"])
}

export const markTaskComplete = async (taskId) => {
  const task = await Task.findByIdAndUpdate(
    taskId,
    { status: "completed" },
    { new: true }
  )
  return task.populate(["createdBy", "assignedTo"])
}
