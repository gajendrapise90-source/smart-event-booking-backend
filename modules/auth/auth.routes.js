
const express = require("express");
const router = express.Router();

const authController = require("./auth.controller");

// Authentication test
router.get("/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication API is working!"
    });
});

// Register user
router.post("/register", authController.register);

// Login user
router.post("/login", authController.login);

module.exports = router;
