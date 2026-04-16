import express from "express"
import { getDashboard } from "../controllers/owner.controller.js"
import { verifyToken } from "../middlewares/auth.middleware.js"
import { allowRoles } from "../middlewares/role.middleware.js"

const router = express.Router()

router.get("/dashboard", verifyToken, allowRoles("OWNER"), getDashboard)

export default router