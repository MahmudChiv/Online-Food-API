import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { User } from "./auth.user.model";
import { sendVerificationMail } from "../utils/sendVerificationMail";
import { generateOTP, verifyOTP } from "../utils/OTP";
import { signAccessToken, signRefreshToken } from "../utils/tokenIssuer";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppError } from "../middlewares/errorHandler";

export const signup = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { fullName, username, email, phone, password, role } = req.body;

  const { otp, expiresAt } = generateOTP();
  try {
    await sendVerificationMail(email, otp);
  } catch (error) {
    return res.status(500).json({ error: "Failed to send verification email" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    fullName,
    username,
    email,
    phone,
    password: hashedPassword,
    role,
    otp,
    otpExpires: expiresAt,
  });
  const accessToken = signAccessToken(newUser.id, newUser.role);
  const refreshToken = signRefreshToken(newUser.id, newUser.role);
  newUser.refreshToken = await bcrypt.hash(refreshToken, 10);
  await newUser.save();
  if (!newUser) throw new AppError("Failed to create user", 500);

  return res
    .cookie("access_token", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    })
    .cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .status(201)
    .json({ message: "User created successfully, verification email sent" });
};

export const login = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  const userExist = await User.findOne({ where: { email } });
  if (!userExist) return res.status(404).json({ message: "User not found." });

  // Check if user has verified email (otp is cleared)
  if (userExist.otp)
    return res.status(400).json({ message: "Please verify your email first." });

  const isMatch = await bcrypt.compare(password, userExist.password);
  if (!isMatch)
    return res.status(400).json({ error: "Invalid email or password" });

  const accessToken = signAccessToken(userExist.id, userExist.role);
  const refreshToken = signRefreshToken(userExist.id, userExist.role);
  userExist.refreshToken = await bcrypt.hash(refreshToken, 10);
  await userExist.save();

  return res
    .cookie("access_token", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    })
    .cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .status(200)
    .json({ message: "Login successful" });
};

export const verifyEmail = async (req: Request, res: Response) => {
  const user = req.user as User;
  if (!user)
    return res.status(401).json({ msg: "Unauthorized from line 103!" });

  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { otp } = req.body;
  const isVerified = verifyOTP(otp, user.otp, user.otpExpires);
  if (!isVerified) {
    user.otp = "";
    await user.save();
    return res.status(400).json({ error: "Invalid or expired OTP" });
  }
  user.otp = "";
  await user.save();
  return res.status(200).json({ message: "Email verified successfully" });
};

export const reSendOtp = async (req: Request, res: Response) => {
  const user = req.user as User;
  if (!user) return res.status(401).json({ msg: "Unauthorized" });

  try {
    const { otp, expiresAt } = generateOTP();
    await sendVerificationMail(user.email, otp);
    user.otp = otp;
    user.otpExpires = expiresAt;
    await user.save();
    return res.status(200).json({ msg: "New OTP sent" });
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
};

export const refreshToken = async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken)
    return res.status(401).json({ msg: "Refresh token required" });

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_KEY!) as {
      sub: string;
    };
    const user = await User.findByPk(decoded.sub);
    if (!user || !user.refreshToken)
      return res.status(403).json({ msg: "Invalid refresh token" });

    const isValid = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isValid) return res.status(403).json({ msg: "Invalid refresh token" });

    const newAccessToken = signAccessToken(user.id, user.role);
    return res
      .cookie("access_token", newAccessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 15 * 60 * 1000,
      })
      .status(200)
      .json({ msg: "Access token refreshed" });
  } catch (error) {
    return res.status(403).json({ msg: "Invalid refresh token" });
  }
};
