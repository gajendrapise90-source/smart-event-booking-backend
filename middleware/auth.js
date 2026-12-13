
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify JWT and attach user to req.user
const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            req.user = await User.findById(decoded.id).select("-password");

            if (!req.user) {
                return res.status(401).json({
                    message: "User not found"
                });
            }
if (req.user.isActive === false) {
    return res.status(403).json({
        message: "Your account has been deactivated. Please contact the administrator."
    });
}
            return next();

        } catch (error) {
            return res.status(401).json({
                message: "Not authorized, invalid token"
            });
        }
    }

    return res.status(401).json({
        message: "Not authorized, no token provided"
    });
};
// Optional JWT authentication
const optionalProtect = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Allow public visitors without a token
    if (!authHeader || !authHeader.startsWith("Bearer")) {
        return next();
    }

    try {
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        if (req.user.isActive === false) {
            return res.status(403).json({
                message: "Your account has been deactivated. Please contact the administrator."
            });
        }

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Not authorized, invalid token"
        });
    }
};
// Role-Based Access Control
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Access denied: Role (${req.user?.role}) is not authorized`
            });
        }

        next();
    };
};

module.exports = { protect, authorize, optionalProtect };