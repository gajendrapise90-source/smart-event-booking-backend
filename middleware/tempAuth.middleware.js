const tempAuth = (req, res, next) => {
    const userId = req.headers["x-test-user-id"];

    // Validate temporary test user ID
    if (!userId || !/^[a-fA-F0-9]{24}$/.test(userId)) {
        return res.status(401).json({
            success: false,
            message: "Valid test user ID is required."
        });
    }

    // Attach test user information
    req.user = {
        id: userId
    };

    next();
};

module.exports = tempAuth;