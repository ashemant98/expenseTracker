const express = require("express");
const {
  testController,
  signupController,
  loginController,
} = require("../controllers/userController");

const router = express.Router();

router.get("/test2", testController);

router.post("/signup", signupController);
router.post("/login", loginController);
module.exports = router;
