import * as taskService from "../services/task.service.js"

export const createTask = async (req, res) => {
  const { title, description, dueDate, priority, team, assignedTo, tags } = req.body

  if (!title || !team) {
    return res.status(400).json({ message: "Title and team are required" })
  }

  const task = await taskService.createTask({
    title,
    description,
    dueDate,
    priority: priority || "medium",
    team,
    assignedTo,
    createdBy: req.user._id,
    tags: tags || []
  })

  res.status(201).json({ message: "Task created successfully", task })
}

export const getTasks = async (req, res) => {
  const { status, priority, team, assignedTo, search, sort } = req.query
  
  const filters = {}
  if (status) filters.status = status
  if (priority) filters.priority = priority
  if (team) filters.team = team
  if (assignedTo) filters.assignedTo = assignedTo
  if (search) filters.search = search
  if (sort) filters.sort = sort

  const tasks = await taskService.getAllTasks(filters)
  res.json({ total: tasks.length, tasks })
}

export const getTaskById = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id)
  
  if (!task) {
    return res.status(404).json({ message: "Task not found" })
  }

  res.json(task)
}

export const updateTask = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id)
  
  if (!task) {
    return res.status(404).json({ message: "Task not found" })
  }

  // Check authorization
  if (task.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized to update this task" })
  }

  const updatedTask = await taskService.updateTask(req.params.id, req.body)
  res.json({ message: "Task updated successfully", task: updatedTask })
}

export const deleteTask = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id)
  
  if (!task) {
    return res.status(404).json({ message: "Task not found" })
  }

  // Check authorization
  if (task.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized to delete this task" })
  }

  await taskService.deleteTask(req.params.id)
  res.json({ message: "Task deleted successfully" })
}

export const assignTask = async (req, res) => {
  const { userId } = req.body

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" })
  }

  const task = await taskService.getTaskById(req.params.id)
  
  if (!task) {
    return res.status(404).json({ message: "Task not found" })
  }

  const assignedTask = await taskService.assignTask(req.params.id, userId)
  res.json({ message: "Task assigned successfully", task: assignedTask })
}

export const markTaskComplete = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id)
  
  if (!task) {
    return res.status(404).json({ message: "Task not found" })
  }

  const completedTask = await taskService.markTaskComplete(req.params.id)
  res.json({ message: "Task marked as completed", task: completedTask })
}

export const getMyTasks = async (req, res) => {
  const filters = {
    $or: [
      { createdBy: req.user._id },
      { assignedTo: req.user._id }
    ]
  }

  const tasks = await taskService.getAllTasks()
  const myTasks = tasks.filter(task => 
    task.createdBy._id.toString() === req.user._id.toString() ||
    (task.assignedTo && task.assignedTo._id.toString() === req.user._id.toString())
  )
  
  res.json({ total: myTasks.length, tasks: myTasks })
}
