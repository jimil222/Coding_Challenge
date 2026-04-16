import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"

const Rating = sequelize.define("Rating", {
  rating: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      max: 5
    }
  }
})

export default Rating