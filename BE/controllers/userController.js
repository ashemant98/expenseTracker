const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const userModel = require("../models/userModel");

const testController = (req, res) => {
  res.json({
    message: "Test route",
  });
};

const signupController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      email,
      username,
      password: hashedPassword,
    });

    res.status(200).json({
      message: "Signup successfull",
      success: true,
      user,
    });
  } catch (e) {
    console.log(e);
    res.json({
      message: "signup failed",
      success: false,
      e,
    });
  }
};

const loginController = async (req, res) => {
  const { username, email, password } = req.body;

  const foundUser = await userModel.findOne({
    email,
  });
  if (!foundUser)
    res.status(200).json({
      success: false,
      message: "Incorrect email",
    });
  else {
    if (await bcrypt.compare(password, foundUser.password)) {
      const token = JWT.sign({ id: foundUser._id }, process.env.JWT_SECRET_KEY);

      res.json({
        message: "Login successfull",
        token,
      });
    } else {
      res.json({
        message: "Incorrect password",
      });
    }
  }
};

module.exports = {
  testController,
  signupController,
  loginController,
};
