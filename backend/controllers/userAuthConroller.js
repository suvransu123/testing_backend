import User from "../models/user.model.js";
import bcrypt, { genSalt } from "bcryptjs";
import jwt from "jsonwebtoken";

import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config();

export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(401).json({
        success: false,
        message: "User is already registered, please login",
      });
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "admin",
    });

    res.status(201).json({
      success: true,
      message: "User is registered successfully",
      user: newUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "User is not registered",
    });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User is not registered",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Incorrect password",
      });
    }
    const token = jwt.sign( { id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRY,
    });
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      secure: false,
      sameSite: "lax", // ✅ FIX THIS
    });
    res.status(200).json({
      success: true,
      token, // 👈 add this
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const logout = async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
    secure: false,
    sameSite: "lax", // ✅ FIX THIS
  });
  res.status(200).json({
    success: true,
    message: "User is logged out successfully",
  });
};
export const userDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      message: "User is logged in successfully",
      user,
    });
  } catch (error) {
    console.log(error);
  }
};
//  export  const adminDashboard = async (req, res) => {
//   try {
//     if (req.user.role !== "admin") {
//       return res.status(401).json({
//         success: false,
//         message: "token is expire please login",
//       });
//       const users=User.find({}).select('-password');
//        res.status(201).json({
//         success:true,
//         message:'All user fetch successfully',
//         users
//        })
//     }
//   } catch (error) {
//      res.status(500).json({
//       success:false,
//       message:'server error'

//      })
//   }
// };
export const adminDashboard = async (req, res) => {
  try {
    // 🔐 Admin check
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only",
      });
    }

    // 👇 Fetch users
    const users = await User.find({}).select("-password");

    res.status(200).json({
      success: true,
      message: "All users fetched successfully",
      users,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};