import mongoose from "mongoose";

export const dbConfig = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database has been connected");
    } catch (error) {
        console.error("Error while database connection", error);
        process.exit(1);    //it stops program immediately if error occurs while connecting to database
    }
}