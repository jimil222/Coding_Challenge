import * as ownerService from "../services/owner.service.js"

export const getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id

    const data = await ownerService.getOwnerDashboard(ownerId)

    res.json(data)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}