import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import Role from "../models/Role.js"
import User from "../models/User.js"

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body
    const existingUser = await UserRole.findOne({ email })
    if (existingUser) return res.status(400).json({ message: "User already exists" })

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new UserRole({ name, email, password: hashedPassword })
    await user.save()

    let roleData = await Role.findOne({ name: role })
    if (!roleData) {
      roleData = await new Role({ name: role }).save()
    }

    await new UserRole({ userId: user._id, roleId: roleData._id }).save()
    res.json({ message: "User registered successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: "User not found" })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" })

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    )

    res.json({ token })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
