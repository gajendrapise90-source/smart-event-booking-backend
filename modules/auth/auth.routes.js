
const express = require("express");
const router = express.Router();

router.get("/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication API is working!"
    });
});

module.exports = router;
