import mongoose from "mongoose";
import dotevn from "dotenv";
dotevn.config();
const connectDB=async ()=>{
    try{
        const connect=await mongoose.connect(process.env.MONGO_URL);
        console.log('database is connected successfully'); 
    }
    catch(error){
        console.log('database is not connected', error.message);
    }
}
export default connectDB;