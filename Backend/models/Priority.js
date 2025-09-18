import mongoose from "mongoose"

const prioritySchema = new mongoose.Schema({
  name: { type: String, unique: true }
})

export default mongoose.model("Priority", prioritySchema)
