const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";

module.exports = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header)
    return res.status(401).json({
      success: false,
      error: "No token",
    });
  const parts = header.split(" ");
  if (parts.length !== 2)
    return res
      .status(401)
      .json({ success: false, error: "Token format error" });
  try {
    const payload = jwt.verify(parts[1], JWT_SECRET);
    req.user = { id: payload.id };
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: "Invalid token" });
  }
};
