const express = require("express");
const app = express();
const dotenv = require("dotenv");
const userRoute = require("./routes/userRoutes");
const connectDb = require("./utils/connectDb");

dotenv.config();

const PORT = process.env.PORT || 4000;

app.use(express.json());

app.use("/api/v1/test", userRoute);
app.use("/api/v1/user", userRoute);

const startserver = async () => {
  try {
    await connectDb();
    console.log("db connected");
    app.listen(PORT, () => {
      console.log("server is running on port " + PORT);
    });
  } catch (e) {
    console.log("error");
    console.log(e);
  }
};

startserver();
