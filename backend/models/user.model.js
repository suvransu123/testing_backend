

import  mongoose from "mongoose";
const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,'user name is required']
    },
    email:{
        type:String,
        required:[true,'user email is required'],
        unique:true,
        index:true
    },
    password:{
      type:String,
      required:[true,"user password is required"]
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    }
},
{
    timestamps:true
})
const User=mongoose.model("User",userSchema);
export default User;
