import Status from "../models/Status.js"

export const getStatuses = async (req, res) => {
  res.json(await Status.find())
}

export const createStatus = async (req, res) => {
  const status = new Status(req.body)
  await status.save()
  res.json(status)
}

export const updateStatus = async (req, res) => {
  const status = await Status.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(status)
}

export const deleteStatus = async (req, res) => {
  await Status.findByIdAndDelete(req.params.id)
  res.json({ message: "Status deleted" })
}
