import { registerUser, loginUser } from "../services/auth.service.js"

export const register = async (req, res) => {
  const user = await registerUser(req.body)

  res.status(201).json({
    message: "User registered successfully",
    user
  })
}

export const login = async (req, res) => {
  const { user, token } = await loginUser(req.body)

  res.json({
    message: "Login successful",
    token,
    user
  })
}