import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import genToken from "../config/token.js"

const isProduction =
  process.env.NODE_ENV === "production" || process.env.RENDER === "true"
const sessionCookieOptions = {
  httpOnly: true,
  path: "/",
  sameSite: isProduction ? "none" : "strict",
  secure: isProduction,
}

 export const signUp = async (req, res) =>{
try{
    const body = req.body ?? {}
    const name = typeof body.name === "string" ? body.name.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = body.password

    if (!name || !email || typeof password !== "string") {
      return res.status(400).json({message: "Name, email, and password are required."})
    }

    if (User.db.readyState !== 1) {
      return res.status(503).json({message: "Sign-up is temporarily unavailable. Please try again shortly."})
    }

     const existEmail =  await User.findOne({email})
  if(existEmail){
    return res.status(400).json({message: " email already exists!"})
  }

  if(password.length<6){
    return res.status(400).json({message: " password must be atleast 6 characters!"})
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    name, password:hashedPassword, email
  })

  const token = await genToken(user._id)
  res.cookie("token", token, {
    ...sessionCookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
  
  return res.status(201).json(user)
} catch (error){
  console.error("Sign-up failed:", error)
  return res.status(500).json({message: "Could not create your account right now. Please try again."})
}
}

export const Login = async (req, res) =>{
try{
    const body = req.body ?? {}
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = body.password

    if (!email || typeof password !== "string" || !password) {
      return res.status(400).json({message: "Email and password are required."})
    }

    if (User.db.readyState !== 1) {
      return res.status(503).json({message: "Sign-in is temporarily unavailable. Please try again shortly."})
    }

     const user =  await User.findOne({email})
  if(!user){
    return res.status(401).json({message: "Invalid email or password."})
  }

  const isMatch = await bcrypt.compare(password, user.password)
  
  if(!isMatch){
    return res.status(401).json({message: "Invalid email or password."})
  
  }
  const token = await genToken(user._id)
  res.cookie("token", token, {
    ...sessionCookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
  
  return res.status(200).json(user)
} catch (error){
  console.error("Sign-in failed:", error)
  return res.status(500).json({message: "Could not sign in right now. Please try again."})
}

}

export const logOut = async (req,res)=>{
  try{
res.clearCookie("token", sessionCookieOptions)
return res.status(200).json({message:"log out succssfully"})
  } catch(error){
return res.status(500).json({message: `logout error ${error}`})

  }
}