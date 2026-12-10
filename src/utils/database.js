const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
  console.log("DB Connection established successfully!");
};

module.exports = { connectDB };
