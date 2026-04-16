import { Store, Rating } from "../models/index.js"
import sequelize from "../config/db.js"

// get all stores
export const getStores = async (userId) => {
  const stores = await Store.findAll({
    include: [
      {
        model: Rating,
        attributes: [],
      }
    ],
    attributes: {
      include: [
        [
          sequelize.fn("AVG", sequelize.col("Ratings.rating")),
          "avgRating"
        ]
      ]
    },
    group: ["Store.id"]
  })

  // get user ratings separately
  const userRatings = await Rating.findAll({
    where: { user_id: userId }
  })

  const ratingMap = {}
  userRatings.forEach(r => {
    ratingMap[r.store_id] = r.rating
  })

  // attach userRating
  return stores.map(store => ({
    ...store.toJSON(),
    userRating: ratingMap[store.id] || null
  }))
}

// submit or update rating
export const submitRating = async (userId, storeId, rating) => {
  const existing = await Rating.findOne({
    where: { user_id: userId, store_id: storeId }
  })

  if (existing) {
    existing.rating = rating
    await existing.save()
    return existing
  }

  return await Rating.create({
    user_id: userId,
    store_id: storeId,
    rating
  })
}