import express from "express"
import { getPriorities, createPriority, updatePriority, deletePriority } from "../controllers/priority.js"
import authMiddleware from "../middleware/auth.js"
const router = express.Router()

router.get("/", authMiddleware, getPriorities)
router.post("/", authMiddleware, createPriority)
router.put("/:id", authMiddleware, updatePriority)
router.delete("/:id",authMiddleware, deletePriority)

export default router;
