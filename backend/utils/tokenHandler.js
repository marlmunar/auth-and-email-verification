import jwt from "jsonwebtoken";

const generateAccessToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
};

const generateRefreshToken = (userId, user, res) => {
  const token = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  user.refreshToken = token;
};

const generateEmailToken = (userId, email) =>
  jwt.sign({ userId, email }, process.env.EMAIL_TOKEN_SECRET, {
    expiresIn: "1h",
  });

const verifyAccessToken = (token) =>
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

const verifyRefreshToken = (token) =>
  jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

const verifyEmailToken = (token) =>
  jwt.verify(token, process.env.EMAIL_TOKEN_SECRET);

export {
  generateAccessToken,
  generateRefreshToken,
  generateEmailToken,
  verifyAccessToken,
  verifyRefreshToken,
  verifyEmailToken,
};
