import dns from "node:dns"
import mongoose from "mongoose"

function isSrvLookupError(error) {
  return (
    error?.syscall === "querySrv" ||
    error?.cause?.syscall === "querySrv" ||
    error?.code === "ESERVFAIL"
  )
}

const connectDB = async () => {
  const mongoUrl = process.env.MONGODB_URL?.trim()
  if (!mongoUrl) {
    console.error("MongoDB connection failed: MONGODB_URL is not configured.")
    return false
  }

  try {
    await mongoose.connect(mongoUrl)
    console.log("db connected")
    return true
  } catch (error) {
    if (!mongoUrl.startsWith("mongodb+srv://") || !isSrvLookupError(error)) {
      console.error(
        "MongoDB connection failed:",
        error instanceof Error ? error.message : "Unknown error",
      )
      return false
    }

    const configuredServers = process.env.MONGODB_DNS_SERVERS
      ?.split(",")
      .map((server) => server.trim())
      .filter(Boolean)
    const fallbackServers = configuredServers?.length
      ? configuredServers
      : ["1.1.1.1", "8.8.8.8"]

    try {
      dns.setServers(fallbackServers)
      await mongoose.connect(mongoUrl)
      console.log("db connected using fallback DNS")
      return true
    } catch (fallbackError) {
      console.error(
        "MongoDB connection failed after DNS fallback:",
        fallbackError instanceof Error ? fallbackError.message : "Unknown error",
      )
      return false
    }
  }
}

export default connectDB