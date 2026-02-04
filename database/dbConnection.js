const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", false);

    const connection = await mongoose.connect(process.env.MONGODB);

    console.log(`MongoDB connected: ${connection.connection.host}/${connection.connection.name} ✅`);
  } catch (error) {
    console.error("MongoDB connection failed ❌");
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
