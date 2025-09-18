import mongoose from "mongoose"

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  statusId: { type: mongoose.Schema.Types.ObjectId, ref: "Status" },
  priorityId: { type: mongoose.Schema.Types.ObjectId, ref: "Priority" },
  assigneeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  creatorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

export default mongoose.model("Task", taskSchema)
