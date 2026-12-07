const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");
const { authenticateToken, JWT_SECRET } = require("../middleware/auth");

const router = express.Router();

const TOKEN_EXPIRY = "7d";

/**
 * POST /api/auth/signup
 * Creates a new user account, returns JWT token + user data.
 */
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password, name, mobile, pan, dob } = req.body;

    // Validate required fields
    if (!username || !email || !password || !name) {
      return res.status(400).json({
        message: "Username, email, password, and name are required.",
      });
    }

    // Check if user already exists
    const existingUser = await UserModel.findOne({
      $or: [{ email: email.toLowerCase() }, { username }],
    });

    if (existingUser) {
      const field =
        existingUser.email === email.toLowerCase() ? "email" : "username";
      return res.status(409).json({
        message: `An account with this ${field} already exists.`,
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = new UserModel({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      name,
      mobile: mobile || "",
      pan: pan || "",
      dob: dob || "",
      avatar: name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .substring(0, 2),
    });

    const savedUser = await newUser.save();

    // Generate JWT
    const token = jwt.sign(
      {
        userId: savedUser._id,
        username: savedUser.username,
        email: savedUser.email,
        name: savedUser.name,
      },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    res.status(201).json({
      message: "Account created successfully!",
      token,
      user: {
        id: savedUser._id,
        username: savedUser.username,
        email: savedUser.email,
        name: savedUser.name,
        avatar: savedUser.avatar,
        mobile: savedUser.mobile,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({
      message: "Failed to create account. Please try again.",
      error: err.message,
    });
  }
});

/**
 * POST /api/auth/login
 * Authenticates user with email/username + password, returns JWT token.
 */
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        message: "Email/username and password are required.",
      });
    }

    // Find user by email or username
    const user = await UserModel.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { username: identifier },
      ],
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials. No account found.",
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        message: "Invalid credentials. Incorrect password.",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        email: user.email,
        name: user.name,
      },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        mobile: user.mobile,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      message: "Login failed. Please try again.",
      error: err.message,
    });
  }
});

/**
 * GET /api/auth/verify
 * Verifies the JWT token and returns the current user's data.
 * Protected route — requires valid Bearer token.
 */
router.get("/verify", authenticateToken, async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.status(200).json({
      message: "Token is valid.",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        mobile: user.mobile,
        pan: user.pan,
        dob: user.dob,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    console.error("Verify error:", err);
    res.status(500).json({
      message: "Verification failed.",
      error: err.message,
    });
  }
});

module.exports = router;
