const JWT = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers["authorization"];
    if (!token)
      res.json({
        message: "Kindly Login again",
      });
    const decodedData = JWT.verify(token, process.env.JWT_SECRET_KEY);

    if (decodedData) {
      req.id = decodedData.id;
      next();
    } else {
      res.json({
        message: "Kindly login again",
      });
    }
  } catch (e) {
    console.log(e);
    console.log("error in middlware");
    res.json({
      error: e,
      message: "error in fetching details",
    });
  }
};

module.exports = authMiddleware;
