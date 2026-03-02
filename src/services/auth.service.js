import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

const sanitizeUser = (user) => {
  const userObject = user.toObject()
  delete userObject.password
  return userObject
}

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    throw new Error("Email already registered")
  }

  const user = await User.create({ name, email, password })

  return sanitizeUser(user)
}

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email })
  if (!user) {
    throw new Error("Invalid credentials")
  }

  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    throw new Error("Invalid credentials")
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )

  return { user: sanitizeUser(user), token }
}