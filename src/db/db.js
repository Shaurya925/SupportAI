const mongoose = require('mongoose')
const config = require("../config/config")

const MONGO_URI = config.MONGO_URI

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected To MongoDB");
  } catch (error) {
    console.error("DB connection error:", error);
  }
}

module.exports = connectDB