import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import sequelize from "./config/db.js"
import authRoutes from "./routes/auth.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import userRoutes from "./routes/user.routes.js"
import ownerRoutes from "./routes/owner.routes.js"
import bcrypt from "bcrypt"
import { User } from "./models/index.js"


dotenv.config()

const app = express()

// middleware
app.use(cors())
app.use(express.json())

// routes
app.use("/api/auth", authRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/user", userRoutes)
app.use("/api/owner", ownerRoutes)

const createAdmin = async () => {
  const existing = await User.findOne({
    where: { email: process.env.ADMIN_EMAIL }
  })

  if (!existing) {
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10)

    await User.create({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      address: "System",
      role: "ADMIN"
    })

    console.log("Admin created")
  } else {
    console.log("Admin already exists")
  }
}

const startServer = async () => {
  try {
    await sequelize.authenticate()
    console.log("DB Connected")

    await sequelize.sync({ alter: true })
    await createAdmin() 
    console.log("Tables Synced")

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })

  } catch (err) {
    console.error("Error", err)
  }
}

startServer()