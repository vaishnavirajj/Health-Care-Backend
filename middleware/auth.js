import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
  // First try to get token from cookies
  let token = req.cookies.authToken;
  
  // If not in cookies, try Authorization header
  if (!token) {
    const authHeader = req.headers["authorization"];
    token = authHeader && authHeader.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ error: "Please login to access this resource" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired session. Please login again." });
    }
    req.user = user;
    next();
  });
};
