import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect("", { dbName: })

        console.log("MangoDB created successfully");
    } catch (error) {
        console.log("MangoDB connection error:", error.message);
        process.exit(1);
    }
}

export default connectDb;