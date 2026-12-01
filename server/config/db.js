import mongoose from "mongoose";
import dns from "node:dns/promises";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully");

    } catch (error) {
        console.log("DB Error:", error);
    }
};

export default connectDB;