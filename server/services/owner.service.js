import { Store, Rating, User } from "../models/index.js"
import sequelize from "../config/db.js"

export const getOwnerDashboard = async (ownerId) => {
  // find store of this owner
  const store = await Store.findOne({
    where: { owner_id: ownerId }
  })

  if (!store) throw new Error("Store not found")

  // average rating
  const avgResult = await Rating.findOne({
    where: { store_id: store.id },
    attributes: [
      [sequelize.fn("AVG", sequelize.col("rating")), "avgRating"]
    ]
  })

  // users who rated
  const ratings = await Rating.findAll({
    where: { store_id: store.id },
    include: [
      {
        model: User,
        attributes: ["name", "email"]
      }
    ]
  })

  const users = ratings.map(r => ({
    name: r.User.name,
    email: r.User.email,
    rating: r.rating
  }))

  return {
    avgRating: avgResult?.dataValues?.avgRating || 0,
    users
  }
}