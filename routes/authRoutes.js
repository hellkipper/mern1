const express = require("express");
const User = require("../models/User");

const router = express.Router();

/* Register */
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.send("User already exists");
  }

  await User.create({ email, password });
  res.send("User registered successfully");
});

/* Login */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || user.password !== password) {
    return res.send("Invalid credentials");
  }

  res.send("Login successful");
});

module.exports = router;
