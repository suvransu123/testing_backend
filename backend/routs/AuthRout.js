import express from "express";
import { registerUser, login } from "../controllers/userAuthConroller.js";
import { userDashboard } from "../controllers/userAuthConroller.js";
import { Verify } from "../middlewares/AuthMiddleWare.js";
import { adminDashboard } from "../controllers/userAuthConroller.js";

import { isAdmin } from "../middlewares/admin.middleware.js";

const router= express.Router();

 router.post('/register',registerUser);
 router.post('/login',login);
 router.get('/dashboard',Verify,userDashboard);
 router.post('/logout',Verify,login);
 router.get('/me',(req,res)=>{
    const token =req.cookies.token;
    if(!token){
        return res.status(401).json({
            success:false,
            message:"user is not login"
        })
    }
    res.json({
        success:true,
        message:'user is login'
    })
 })
 router.get('/admin',Verify,isAdmin,adminDashboard);


export default router;