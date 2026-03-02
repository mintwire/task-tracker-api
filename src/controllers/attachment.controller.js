import * as attachmentService from "../services/attachment.service.js"

export const uploadAttachment = async (req, res) => {
  const { taskId } = req.params
  
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" })
  }

  // In a real application, you would upload to a cloud storage service
  // For now, we'll create a simple file URL
  const attachment = await attachmentService.uploadAttachment({
    filename: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size,
    url: `/uploads/${req.file.filename}`, // This should be a real URL
    task: taskId,
    uploadedBy: req.user._id
  })

  res.status(201).json({ message: "Attachment uploaded successfully", attachment })
}

export const getTaskAttachments = async (req, res) => {
  const { taskId } = req.params

  const attachments = await attachmentService.getTaskAttachments(taskId)
  res.json({ total: attachments.length, attachments })
}

export const getAttachmentById = async (req, res) => {
  const { attachmentId } = req.params

  const attachment = await attachmentService.getAttachmentById(attachmentId)
  
  if (!attachment) {
    return res.status(404).json({ message: "Attachment not found" })
  }

  res.json(attachment)
}

export const deleteAttachment = async (req, res) => {
  const { attachmentId } = req.params

  await attachmentService.deleteAttachment(attachmentId)
  res.json({ message: "Attachment deleted successfully" })
}
