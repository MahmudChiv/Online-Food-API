// utils/sendVerificationMail.ts
import { configDotenv } from "dotenv";
import nodemailer from "nodemailer";
configDotenv();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS,
  },
});

export const sendVerificationMail = async (to: string, code: string) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Your email verification code",
    text: `Hi there 🤗, \n\nYour verification code is: ${code}, It expires in 20 minutes.\n\nThank you!`,
  };

  try {
    return await transporter.sendMail(mailOptions);
  } catch (error: any) {
    console.error("Email sending failed:", error);
    throw error;
  }
};



