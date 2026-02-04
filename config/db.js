import mongoose from "mongoose"

export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected!");
    }
    catch(error){
        console.log("Failed to connect to MONGODB",error);
        process.exit(1); // Exit Failure
    }
}