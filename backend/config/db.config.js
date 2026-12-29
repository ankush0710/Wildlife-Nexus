import mongoose from "mongoose";

// different database connection evemt to monitor the connection process
mongoose.connection.on("connecting", () => {
    console.log("Database connecting...");
});

mongoose.connection.on("connected", () => {
    console.log("Database connected");
});

mongoose.connection.on("disconnected", () => {
    console.log("Database disconnected");
});

mongoose.connection.on("error", (err) => {
    console.log("Database connection error: ", err)
});

export const dbConfig = async (uri = process.env.MONGO_URI) => {
    try {
        if (!uri) {
            throw new Error("MONGO_URI is missing from environment variables");
        }

        await mongoose.connect(uri, { maxPoolSize: 10 });
        console.log("Database connect successfully");

    } catch (error) {
        console.error("Error while database connection", error);
        throw error;
    }
}