require("dotenv").config();
const mongoose = require("mongoose");

const mongoURL = process.env.MONGODB_URL;

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(mongoURL);
    if (connect) {
      console.log("MongoDB connected successfully");
    } else {
      console.log("MongoDB connection failed");
    }
  } catch (error) {
    console.error("MongoDB connection error:", error);

  }
};

module.exports = connectDB;
