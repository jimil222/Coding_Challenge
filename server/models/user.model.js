import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  password: {
    type: DataTypes.STRING
  },
  address: {
    type: DataTypes.STRING
  },
  role: {
    type: DataTypes.ENUM("ADMIN", "USER", "OWNER"),
    defaultValue: "USER"
  }
})

export default User