import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import userRouter from "./routes/user.routes.js"
import cookieParser from "cookie-parser"
import geminiResponse from "./gemini.js"
dotenv.config()

const app = express()
const port = process.env.PORT || 5000

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://virtual-assistant-69i298t0i-sneha-6413.vercel.app",
  ...(process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
])

app.use((req, res, next) => {
  const origin = req.get("origin")

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin)
    res.setHeader("Access-Control-Allow-Credentials", "true")
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")
    res.vary("Origin")
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(origin && !allowedOrigins.has(origin) ? 403 : 204)
  }

  next()
})

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)

app.get("/", async (req, res) => {
  const { prompt, assistantName, userName } = req.query
  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ message: "A non-empty prompt is required." })
  }

  try {
    const response = await geminiResponse(prompt, {
      assistantName: typeof assistantName === "string" ? assistantName : undefined,
      userName: typeof userName === "string" ? userName : undefined,
    })
    return res.json(response)
  } catch (error) {
    console.error(
      "Gemini request failed:",
      error instanceof Error ? error.message : "Unknown error",
    )
    return res.status(502).json({ message: "Gemini could not generate a response." })
  }
})
const server = app.listen(port, "0.0.0.0", () => {
  connectDB()
  console.log(`server started on http://0.0.0.0:${port}`)
})

server.on("error", (error) => {
  console.error("Backend listen failed:", error)
})