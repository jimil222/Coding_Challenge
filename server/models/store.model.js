import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"

const Store = sequelize.define("Store", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  address: DataTypes.STRING
})

export default Store