const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
  } catch (e) {
    console.log("Error in connecting to db");
    throw e;
  }
};

module.exports = connectDb;
