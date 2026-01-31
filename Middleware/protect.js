import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  // Support both x-auth-token and Authorization header
  let token = req.headers["x-auth-token"];
  
  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }
  }
  
  if (!token) {
    return res.status(401).json({ message: "No Token" });
  }
  
  try {
    const decode = jwt.verify(token, process.env.JWT_TOKEN);
    req.user = decode.user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid Token" });
  }
};

export default auth;
