import Attachment from "../models/attachment.model.js"
import Task from "../models/task.model.js"

export const uploadAttachment = async (attachmentData) => {
  const attachment = await Attachment.create(attachmentData)
  
  // Add attachment to task
  await Task.findByIdAndUpdate(
    attachmentData.task,
    { $push: { attachments: attachment._id } }
  )

  return attachment.populate("uploadedBy", "name email")
}

export const getTaskAttachments = async (taskId) => {
  return await Attachment.find({ task: taskId })
    .populate("uploadedBy", "name email")
    .sort({ createdAt: -1 })
}

export const getAttachmentById = async (attachmentId) => {
  return await Attachment.findById(attachmentId)
    .populate("uploadedBy", "name email")
}

export const deleteAttachment = async (attachmentId) => {
  const attachment = await Attachment.findById(attachmentId)
  
  // Remove attachment from task
  await Task.findByIdAndUpdate(
    attachment.task,
    { $pull: { attachments: attachmentId } }
  )

  return await Attachment.findByIdAndDelete(attachmentId)
}
