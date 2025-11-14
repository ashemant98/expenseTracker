import express from "express";
const app = express();
import { configDotenv } from "dotenv";
import cors from "cors";
import userRoute from "./routes/userRoutes.js";

configDotenv();

const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/v1/test", userRoute);
app.use("/api/v1/user", userRoute);

// app.use("*", (req, res) => {
//   res.status(404).json({
//     message: "Route not found",
//   });
// });

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
