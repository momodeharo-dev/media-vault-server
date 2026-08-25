const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const isAuthenticated = require("../middleware/isAuthenticated");
const User = require("../models/User.model");

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    if (name.trim() === "") {
      return res.status(400).json({
        message: "Name cannot be empty",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const foundUser = await User.findOne({
      email: normalizedEmail,
    });

    if (foundUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    next(error);
  }
});

// LOGIN
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const foundUser = await User.findOne({
      email: normalizedEmail,
    });

    if (!foundUser) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordCorrect = await bcrypt.compare(
      password,
      foundUser.password
    );

    if (!passwordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const authToken = jwt.sign(
      {
        _id: foundUser._id,
        email: foundUser.email,
        name: foundUser.name,
      },
      process.env.TOKEN_SECRET,
      {
        expiresIn: "6h",
      }
    );

    res.status(200).json({
      message: "Login successful",
      authToken,
    });
  } catch (error) {
    next(error);
  }
});

// VERIFY
router.get("/verify", isAuthenticated, (req, res) => {
  res.status(200).json({
    message: "User is authenticated",
    user: req.user,
  });
});

module.exports = router;