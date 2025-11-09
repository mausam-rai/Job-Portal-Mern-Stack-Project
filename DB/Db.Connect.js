import mongoose from "mongoose";

const connectDb= async(req, res)=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connect Successfully!")
    } catch (error) {
        console.log("Error Connecting Database", error)
    }
}
export default connectDb;