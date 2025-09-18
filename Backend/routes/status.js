import express from "express"
import { getStatuses, createStatus, updateStatus, deleteStatus } from "../controllers/status.js"
import authMiddleware from "../middleware/auth.js"
const router = express.Router()

router.get("/", authMiddleware, getStatuses)
router.post("/", authMiddleware, createStatus)
router.put("/:id", authMiddleware, updateStatus)
router.delete("/:id", authMiddleware, deleteStatus)

export default router
