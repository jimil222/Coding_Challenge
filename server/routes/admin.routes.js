import express from "express"
import {
  addUser,
  addStore,
  getDashboard,
  getUsers,
  getStores,
  getUserById
} from "../controllers/admin.controller.js"

import { verifyToken } from "../middlewares/auth.middleware.js"
import { allowRoles } from "../middlewares/role.middleware.js"

const router = express.Router()

router.use(verifyToken, allowRoles("ADMIN"))

router.post("/add-user", addUser)
router.post("/add-store", addStore)

router.get("/dashboard", getDashboard)
router.get("/users", getUsers)
router.get("/stores", getStores)
router.get("/users/:id", getUserById)


export default router