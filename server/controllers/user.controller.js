import * as userService from "../services/user.service.js"

export const getStores = async (req, res) => {
  try {
    const userId = req.user.id
    const stores = await userService.getStores(userId)

    res.json(stores)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const submitRating = async (req, res) => {
  try {
    const userId = req.user.id
    const { storeId, rating } = req.body

    const result = await userService.submitRating(userId, storeId, rating)

    res.json({
      message: "Rating submitted",
      data: result
    })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}