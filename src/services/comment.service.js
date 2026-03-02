import Comment from "../models/comment.model.js"
import Task from "../models/task.model.js"

export const createComment = async (commentData) => {
  const comment = await Comment.create(commentData)
  
  // Add comment to task
  await Task.findByIdAndUpdate(
    commentData.task,
    { $push: { comments: comment._id } }
  )

  return comment.populate("author", "name email")
}

export const getTaskComments = async (taskId) => {
  return await Comment.find({ task: taskId })
    .populate("author", "name email")
    .sort({ createdAt: -1 })
}

export const updateComment = async (commentId, updateData) => {
  return await Comment.findByIdAndUpdate(commentId, updateData, { new: true })
    .populate("author", "name email")
}

export const deleteComment = async (commentId) => {
  const comment = await Comment.findById(commentId)
  
  // Remove comment from task
  await Task.findByIdAndUpdate(
    comment.task,
    { $pull: { comments: commentId } }
  )

  return await Comment.findByIdAndDelete(commentId)
}

export const likeComment = async (commentId, userId) => {
  return await Comment.findByIdAndUpdate(
    commentId,
    { $addToSet: { likes: userId } },
    { new: true }
  ).populate("author", "name email")
}

export const unlikeComment = async (commentId, userId) => {
  return await Comment.findByIdAndUpdate(
    commentId,
    { $pull: { likes: userId } },
    { new: true }
  ).populate("author", "name email")
}
