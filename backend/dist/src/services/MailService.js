"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const nodemailer_1 = __importDefault(require("nodemailer"));
class MailService {
    transporter = nodemailer_1.default.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });
    async sendResetPasswordOtp(email, otp) {
        await this.transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Password Reset OTP",
            html: `
                <h2>Password Reset Request</h2>
                <p>Your OTP code is:</p>
                <h1>${otp}</h1>
                <p>
                    This code will expire in 10 minutes.
                </p>
                <p>
                    If you did not request a password reset,
                    please ignore this email.
                </p>
            `
        });
    }
}
exports.default = new MailService();
