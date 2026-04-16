import * as authService from "../services/auth.service.js"

export const signup = async (req, res) => {
  try {
    const user = await authService.signup(req.body)

    res.status(201).json({
      message: "User registered successfully",
      user
    })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const data = await authService.login(email, password)

    res.json(data)
  } catch (err) {
    res.status(401).json({ message: err.message })
  }
}

export const updatePassword = async (req, res) => {
  try {
    const userId = req.user.id
    const { oldPassword, newPassword } = req.body

    const result = await authService.updatePassword(
      userId,
      oldPassword,
      newPassword
    )

    res.json(result)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}