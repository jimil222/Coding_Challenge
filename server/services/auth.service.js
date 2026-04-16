import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { User } from "../models/index.js"
import { validateUser } from "../validations/user.validation.js"

export const signup = async (data) => {
  const { name, email, password, address } = data

  validateUser(data)

  // check existing user
  const existingUser = await User.findOne({ where: { email } })
  if (existingUser) {
    throw new Error("User already exists")
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    address,
    role: "USER"
  })

  return user
}

export const login = async (email, password) => {
  const user = await User.findOne({ where: { email } })

  if (!user) throw new Error("User not found")

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) throw new Error("Invalid password")

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )

  return { token, user }
}

export const updatePassword = async (userId, oldPassword, newPassword) => {
  const user = await User.findByPk(userId)

  if (!user) throw new Error("User not found")

  const isMatch = await bcrypt.compare(oldPassword, user.password)

  if (!isMatch) throw new Error("Old password incorrect")

  const hashedPassword = await bcrypt.hash(newPassword, 10)

  user.password = hashedPassword
  await user.save()

  return { message: "Password updated successfully" }
}