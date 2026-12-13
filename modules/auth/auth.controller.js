
const jwt = require("jsonwebtoken");
const User = require("../../models/User");
const crypto = require("crypto");
const { sendPasswordResetEmail } = require("../../config/email");

const generateToken = (id, role) => {
    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

// Register a new user
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide name, email, and password"
            });
        }

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                message: "User already exists with this email"
            });
        }

        const allowedRoles = ["User", "Organizer", "Admin"];
        const assignedRole = "User";

        const user = await User.create({
            name,
            email,
            password,
            role: assignedRole
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login user
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
if (user && user.isActive === false) {
    return res.status(403).json({
        message: "Your account has been deactivated. Please contact the administrator."
    });
}
        if (user && await user.matchPassword(password)) {
            return res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, user.role)
            });
        }

        res.status(401).json({
            message: "Invalid email or password"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Forgot Password
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Please provide your email address"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        // Same response whether the account exists or not.
        const successResponse = {
            message: "If an account exists with this email, a password reset link has been sent."
        };

        if (!user) {
            return res.status(200).json(successResponse);
        }

        // Generate a secure random token.
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Store only the hashed token in MongoDB.
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        const resetUrl =
            `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        try {
            await sendPasswordResetEmail(user.email, resetUrl);
        } catch (emailError) {
            user.resetPasswordToken = null;
            user.resetPasswordExpires = null;
            await user.save();

            throw emailError;
        }

        return res.status(200).json(successResponse);

    } catch (error) {
        console.error("Forgot password error:", error.message);

        return res.status(500).json({
            message: "Unable to process your request. Please try again later."
        });
    }
};


// Reset Password
exports.resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password || password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // Hash the token received from the reset link.
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // Atomically find and consume the valid token.
        const user = await User.findOneAndUpdate(
            {
                resetPasswordToken: hashedToken,
                resetPasswordExpires: { $gt: new Date() }
            },
            {
                $set: {
                    resetPasswordToken: null,
                    resetPasswordExpires: null
                }
            },
            { new: true }
        );

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired password reset link"
            });
        }

        // Existing User pre-save middleware hashes the new password.
        user.password = password;
        await user.save();

        return res.status(200).json({
            message: "Password reset successful. You can now log in."
        });

    } catch (error) {
        console.error("Reset password error:", error.message);

        return res.status(500).json({
            message: "Unable to reset password. Please try again."
        });
    }
};
