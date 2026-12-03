import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb+srv://aimableirakoze200_db_user:Tresor7@cluster0.qxfzw3i.mongodb.net/")

        console.log("MangoDB created successfully");
    } catch (error) {
        console.log("MangoDB connection error:", error.message);
        process.exit(1);
    }
}

export default connectDb;