import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const Verify = async (req, res, next) => {
  const token = req.cookies.token;

  // ❌ No token
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "User is not logged in"
    });
  }

  try {
    // ✅ Verify token
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach user to request
     const user = await User.findById(decode.id);
    if(!user){
        return res.status(401).json({
            success:falsle,
            message:"user not found"
        })
    }
    req.user=user;

    next(); // move to next middleware/controller

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};