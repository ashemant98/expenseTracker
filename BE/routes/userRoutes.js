import express from "express";
// const {
//   testController,
//   signupController,
//   loginController,
// } = require("../controllers/userController");

import {
  testController,
  signupController,
  loginController,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/test2", testController);

router.post("/signup", signupController);
router.post("/login", loginController);

export default router;
