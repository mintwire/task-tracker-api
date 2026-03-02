import * as commentService from "../services/comment.service.js"

export const createComment = async (req, res) => {
  const { content } = req.body
  const { taskId } = req.params

  if (!content) {
    return res.status(400).json({ message: "Comment content is required" })
  }

  const comment = await commentService.createComment({
    content,
    task: taskId,
    author: req.user._id
  })

  res.status(201).json({ message: "Comment created successfully", comment })
}

export const getTaskComments = async (req, res) => {
  const { taskId } = req.params

  const comments = await commentService.getTaskComments(taskId)
  res.json({ total: comments.length, comments })
}

export const updateComment = async (req, res) => {
  const { content } = req.body
  const { commentId } = req.params

  if (!content) {
    return res.status(400).json({ message: "Comment content is required" })
  }

  const comment = await commentService.updateComment(commentId, { content })
  res.json({ message: "Comment updated successfully", comment })
}

export const deleteComment = async (req, res) => {
  const { commentId } = req.params

  await commentService.deleteComment(commentId)
  res.json({ message: "Comment deleted successfully" })
}

export const likeComment = async (req, res) => {
  const { commentId } = req.params

  const comment = await commentService.likeComment(commentId, req.user._id)
  res.json({ message: "Comment liked", comment })
}

export const unlikeComment = async (req, res) => {
  const { commentId } = req.params

  const comment = await commentService.unlikeComment(commentId, req.user._id)
  res.json({ message: "Comment disliked", comment })
}
