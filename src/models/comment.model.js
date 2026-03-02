import mongoose from "mongoose"

const commentSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    task: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
  },
  { timestamps: true }
)

export default mongoose.model("Comment", commentSchema)
