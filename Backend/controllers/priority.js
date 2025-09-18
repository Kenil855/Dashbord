import Priority from "../models/Priority.js"

export const getPriorities = async (req, res) => {
  res.json(await Priority.find())
}

export const createPriority = async (req, res) => {
  const priority = new Priority(req.body)
  await priority.save()
  res.json(priority)
}

export const updatePriority = async (req, res) => {
  const priority = await Priority.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(priority)
}

export const deletePriority = async (req, res) => {
  await Priority.findByIdAndDelete(req.params.id)
  res.json({ message: "Priority deleted" })
}
