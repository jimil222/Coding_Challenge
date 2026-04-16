export const allowRoles = (...roles) => {
  return (req, res, next) => {
    try {
      if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Access denied" })
      }

      next()
    } catch (err) {
      return res.status(500).json({ message: "Error in role check" })
    }
  }
}