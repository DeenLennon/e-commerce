const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: Number(process.env.EMAIL_PORT) === 465,

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendEmail = async ({ to, subject, html, text }) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error("Email credentials are not configured.");
    }

    return transporter.sendMail({
        from: `"DIRECTLINKS Support" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
        text,
    });
};

const verifyEmailConnection = async () => {
    return transporter.verify();
};

module.exports = {
    sendEmail,
    verifyEmailConnection,
};
