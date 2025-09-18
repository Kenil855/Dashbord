import Task from "../models/Task.js"

export const getTasks = async (req, res) => {
  const { status, assignee } = req.query
  const filter = {}
  if (status) filter.statusId = status
  if (assignee) filter.assigneeId = assignee
  const tasks = await Task.find(filter)
  res.json(tasks)
}

export const createTask = async (req, res) => {
  const task = new Task(req.body)
  await task.save()
  res.json(task)
}

export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(task)
}

export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id)
  res.json({ message: "Task deleted" })
}
