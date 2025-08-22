import User from "../models/user.model.js";
import { hashPassword, matchPassword } from "../utils/passwordHandler.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/tokenHandler.js";

const signUp = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Incomplete credentials" });
  }

  const hashed = await hashPassword(password);

  try {
    const user = await User.create({ name, email, password: hashed });

    generateAccessToken(user._id, res);
    generateRefreshToken(user._id, user, res);

    await user.save();

    res.status(201).json({ data: user, message: "User successfully created" });
  } catch (error) {
    if (error.code === 11000 && error.keyValue?.email) {
      return res.status(409).json({ message: "Email already in use" });
    }
    return res
      .status(500)
      .json({ message: "Failed to create user, try again later" });
  }
};

const logIn = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Incomplete credentials" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      const err = new Error();
      err.code = "INV_CRED";
      throw err;
    }

    await matchPassword(password, user.password);

    generateAccessToken(user._id, res);
    generateRefreshToken(user._id, user, res);

    await user.save();

    res
      .status(200)
      .json({ data: user, message: "User successfully logged in" });
  } catch (error) {
    console.log(error);
    if (error.code === "INV_CRED") {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    return res
      .status(500)
      .json({ message: "Failed to log in user, try again later" });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      "-password -refreshToken"
    );
    res.status(200).json({ user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to log in user, try again later" });
  }
};

const refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.status(401).json({ error: "No token provided" });

    const payload = verifyRefreshToken(token);
    const user = await User.findById(payload.userId);
    if (!user || user.refreshToken !== token)
      return res.status(403).json({ error: "Invalid refresh token" });

    const newAccessToken = generateAccessToken(user._id, res);
    res.status(200).json({ message: "Access token refreshed" });
  } catch (err) {
    res.status(403).json({ error: "Invalid refresh token" });
  }
};

export { signUp, logIn, getProfile, refreshToken };
