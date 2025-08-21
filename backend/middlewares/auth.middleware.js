import { verifyAccessToken } from "../utils/tokenHandler.js";

const auth = (req, res, next) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const payload = verifyAccessToken(token);
    req.userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ error: "Token expired or invalid" });
  }
};

export default auth;
