import express from "express"
import { getUsers, createUser, updateUser, deleteUser } from "../controllers/user.js"
import authmiddleware from "../middleware/roleMiddleware.js"
const router = express.Router()

router.get("/", authmiddleware, getUsers)
router.post("/", authmiddleware, createUser)
router.put("/:id", authmiddleware, updateUser)
router.delete("/:id", authmiddleware, deleteUser)

export default router
