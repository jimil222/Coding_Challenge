import * as adminService from "../services/admin.service.js"

// add user
export const addUser = async (req, res) => {
  try {
    const user = await adminService.addUser(req.body)

    res.status(201).json({
      message: "User created",
      user
    })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// add store
export const addStore = async (req, res) => {
  try {
    const store = await adminService.addStore(req.body)

    res.status(201).json({
      message: "Store created",
      store
    })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// dashboard
export const getDashboard = async (req, res) => {
  try {
    const data = await adminService.getDashboard()
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// get users with filters
export const getUsers = async (req, res) => {
  try {
    const users = await adminService.getUsers(req.query)
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// get stores with filters
export const getStores = async (req, res) => {
  try {
    const stores = await adminService.getStores(req.query)
    res.json(stores)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// get user details
export const getUserById = async (req, res) => {
  try {
    const user = await adminService.getUserById(req.params.id)
    res.json(user)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}