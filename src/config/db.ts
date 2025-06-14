import mongoose from "mongoose";
import { config } from "./config";

const connectDB = async () => {
  try {

    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });
    mongoose.connection.on("error", (error) => {
      console.log("MongoDB connection error", error);
    });

    await mongoose.connect(config.MONGO_URL_STRING as string);

  } catch (error) {
    console.log("MongoDB connection failed", error);
    process.exit(1);
  }
};

export default connectDB;
