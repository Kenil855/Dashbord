import UserRole from "../models/UserRole.js"

export const getUsers = async (req, res) => {
  const users = await UserRole.find()
  res.json(users)
}

export const createUser = async (req, res) => {
  const user = new UserRole(req.body)
  await user.save()
  res.json(user)
}

export const updateUser = async (req, res) => {
  const user = await UserRole.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(user)
}

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.json({ message: "User deleted" })
}
