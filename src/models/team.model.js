import mongoose from "mongoose"

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        role: {
          type: String,
          enum: ["admin", "member"],
          default: "member"
        }
      }
    ],
    tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Task" }]
  },
  { timestamps: true }
)

export default mongoose.model("Team", teamSchema)
