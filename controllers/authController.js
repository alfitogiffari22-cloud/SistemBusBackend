import User from "../models/User.js";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

/* =========================
   REGISTER
========================= */
export const register = async (
  req,
  res
) => {
  try {
    const { username, password } =
      req.body;

    const hashPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hashPassword,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* =========================
   LOGIN
========================= */
export const login = async (
  req,
  res
) => {
  try {
    const { username, password } =
      req.body;

    const user = await User.findOne({
      username,
    });

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {
      return res.status(400).json({
        message: "Password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      message: "Login berhasil",
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};