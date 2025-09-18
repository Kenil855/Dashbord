import UserRole from "../models/UserRole.js"

const roleMiddleware = (roles) => async (req, res, next) => {
  const userRole = await UserRole.findOne({ userId: req.user.id }).populate("roleId")
  if (!userRole || !roles.includes(userRole.roleId.name)) {
    return res.status(403).json({ message: "Access denied" })
  }
  next()
}

export default roleMiddleware
