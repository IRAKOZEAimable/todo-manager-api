import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect("", { dbName: })

        console.log("MangoDB created successfully");
    } catch (error) {
        
    }
}