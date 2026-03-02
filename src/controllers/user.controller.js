import User from "../models/user.model.js"

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id)
    .select("-password")
    .populate("teams", "name description")

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  res.json(user)
}

export const updateProfile = async (req, res) => {
  const { name, email } = req.body

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name, email },
    { new: true }
  ).select("-password")

  res.json({ message: "Profile updated successfully", user })
}

export const logout = async (req, res) => {
  // JWT doesn't require explicit logout, but you can track tokens if needed
  res.json({ message: "Logged out successfully" })
}
