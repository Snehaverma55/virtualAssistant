import jwt from "jsonwebtoken"
const isAuth = (req, res, next) => {
  const token = req.cookies?.token
  if (!token) {
    return res.status(401).json({ message: "Authentication is required." })
  }

  try {
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET)
    if (typeof verifyToken === "string" || !verifyToken.userId) {
      return res.status(401).json({ message: "Your session is invalid. Please sign in again." })
    }

    req.userId = verifyToken.userId
    return next()
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: "Your session is invalid. Please sign in again." })
    }

    console.error("Authentication check failed:", error)
    return res.status(500).json({ message: "Could not verify your session." })
  }
}

export default isAuth