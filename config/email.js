
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendPasswordResetEmail = async (email, resetUrl) => {
    await transporter.sendMail({
        from: `"EventBook" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Reset Your EventBook Password",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 25px;">
                <h2 style="color: #3563E9;">EventBook</h2>

                <h3>Password Reset Request</h3>

                <p>We received a request to reset your EventBook account password.</p>

                <p>Click the button below to create a new password:</p>

                <a href="${resetUrl}"
                   style="display: inline-block; padding: 12px 22px; background: #3563E9; color: white; text-decoration: none; border-radius: 6px;">
                    Reset Password
                </a>

                <p>This link expires in 15 minutes and can only be used once.</p>

                <p>If you did not request a password reset, you can ignore this email.</p>

                <p>Regards,<br>EventBook Team</p>
            </div>
        `,
    });
};

module.exports = {
    sendPasswordResetEmail,
};
