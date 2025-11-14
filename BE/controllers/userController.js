import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";
import { pool } from "../utils/connectDb.js";

export const testController = (req, res) => {
  res.json({
    message: "Test route",
  });
};

export const signupController = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!name || !email || !password)
      res.json({
        success: false,
        message: "Provide all the fields",
      });

    const userExist = await pool.query({
      text: "SELECT EXISTS (SELECT * FROM usertble WHERE email = $1)",
      values: [email],
    });

    console.log(userExist);
    if (!userExist.rows[0].exist)
      res.json({
        message: "user already exist",
      });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await pool.query({
      text: "INSERT INTO usertble (name,email,password)values($1 , $2 , $3) RETURNING *",
      values: [name, email, hashedPassword],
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

export const loginController = async (req, res) => {
  const { email, password } = req.body;

  const foundUser = await pool.query({
    text: "SELECT * FROM usertble WHERE email = $1",
    values: [email],
  });

  console.log(foundUser);

  const user = foundUser.rows[0];
  console.log(user);
  if (!user)
    res.json({
      status: "failed",
      foundUser,
      user,
      message: "Invalid email or user dont exist",
    });

  if (await bcrypt.compare(password, user.password)) {
    const token = JWT.sign({ id: user.id }, process.env.JWT_SECRET_KEY);

    res.json({
      message: "Login successfull",
      token,
    });
  } else {
    res.json({
      message: "Incorrect password",
    });
  }
};
