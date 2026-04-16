import User from "./user.model.js"
import Store from "./store.model.js"
import Rating from "./rating.model.js"


Store.belongsTo(User, { as: "owner", foreignKey: "owner_id" })

User.hasMany(Rating, { foreignKey: "user_id" })

Store.hasMany(Rating, { foreignKey: "store_id" })

Rating.belongsTo(User, { foreignKey: "user_id" })
Rating.belongsTo(Store, { foreignKey: "store_id" })

export { User, Store, Rating }