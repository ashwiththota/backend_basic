import dns from "node:dns";
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

dns.setServers(["1.1.1.1"]);

const connectDB = async () => {
  try {
    const uri = `${process.env.MONGODB_URI.replace(/\/$/, "")}/${DB_NAME}`;
    const connectionInstance = await mongoose.connect(uri);

    console.log(
      `\n MongoDB connected !! DB HOST : ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("MONGODB connection error", error);
    process.exit(1);
  }
};

export default connectDB;