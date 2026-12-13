
require("dotenv").config();

const {
    verifyEmailConnection,
    sendEmail,
} = require("./config/email");

const test = async () => {
    try {
        await verifyEmailConnection();

        console.log("Gmail SMTP connection successful!");

        await sendEmail({
            to: process.env.EMAIL_USER,
            subject: "DIRECTLINKS Email Test",
            text: "Your DIRECTLINKS support email configuration is working.",
            html: "<h2>DIRECTLINKS</h2><p>Your support email configuration is working!</p>",
        });

        console.log("Test email sent successfully!");

    } catch (error) {
        console.error("Email test failed:", error.message);
    }
};

test();
