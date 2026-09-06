import nodemailer from "nodemailer";

class MailService {
    private transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });

    public async sendResetPasswordOtp(
        email: string,
        otp: string
    ) {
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

export default new MailService();