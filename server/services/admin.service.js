import bcrypt from "bcrypt"
import { User, Store, Rating } from "../models/index.js"
import { Op } from "sequelize"
import sequelize from "../config/db.js"
import { validateUser } from "../validations/user.validation.js"


// add user
export const addUser = async (data) => {
  const { name, email, password, address, role } = data

  validateUser(data)
  if (!["ADMIN", "OWNER"].includes(role)) {
    throw new Error("Invalid role")
  }

  const existing = await User.findOne({ where: { email } })
  if (existing) throw new Error("User already exists")

  const hashedPassword = await bcrypt.hash(password, 10)

  return await User.create({
    name,
    email,
    password: hashedPassword,
    address,
    role
  })
}


// add store
export const addStore = async (data) => {
  const { name, email, address, owner_id } = data

  const owner = await User.findOne({
    where: { id: owner_id, role: "OWNER" }
  })

  if (!owner) throw new Error("Invalid owner_id")

  return await Store.create({
    name,
    email,
    address,
    owner_id
  })
}


// dashboard
export const getDashboard = async () => {
  const totalUsers = await User.count()
  const totalStores = await Store.count()
  const totalRatings = await Rating.count()

  return { totalUsers, totalStores, totalRatings }
}


// get users with filter
export const getUsers = async (query) => {
  const { name, email, address, role } = query

  const where = {}

  if (name) where.name = { [Op.like]: `%${name}%` }
  if (email) where.email = { [Op.like]: `%${email}%` }
  if (address) where.address = { [Op.like]: `%${address}%` }
  if (role) where.role = role

  return await User.findAll({
    where,
    attributes: ["id", "name", "email", "address", "role"]
  })
}


// get stores with filter + avg rating
export const getStores = async (query) => {
  const { name, email, address } = query

  const where = {}

  if (name) where.name = { [Op.like]: `%${name}%` }
  if (email) where.email = { [Op.like]: `%${email}%` }
  if (address) where.address = { [Op.like]: `%${address}%` }

  return await Store.findAll({
    where,
    include: [
      {
        model: Rating,
        attributes: []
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
}


// get user details
export const getUserById = async (id) => {
  const user = await User.findByPk(id, {
    attributes: ["id", "name", "email", "address", "role"]
  })

  if (!user) throw new Error("User not found")

  if (user.role === "OWNER") {
    const store = await Store.findOne({
      where: { owner_id: user.id },
      include: [{ model: Rating, attributes: [] }],
      attributes: [
        [
          sequelize.fn("AVG", sequelize.col("Ratings.rating")),
          "avgRating"
        ]
      ],
      group: ["Store.id"]
    })

    return {
      ...user.toJSON(),
      rating: store?.dataValues?.avgRating || 0
    }
  }

  return user
}