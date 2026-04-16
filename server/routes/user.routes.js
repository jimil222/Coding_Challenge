import express from "express"
import { getStores, submitRating } from "../controllers/user.controller.js"
import { verifyToken } from "../middlewares/auth.middleware.js"
import { allowRoles } from "../middlewares/role.middleware.js"

const router = express.Router()

router.get("/stores", verifyToken, allowRoles("USER"), getStores)

router.post("/ratings", verifyToken, allowRoles("USER"), submitRating)

export default router