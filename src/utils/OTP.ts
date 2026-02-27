import moment from "moment";
import crypto from "crypto";

function generateVerificationCode(): string {
  return crypto.randomBytes(3).toString("hex");
}

const OTP_VALIDITY_DURATION = 20; // in minutes

const generateOTP = () => {
    const otp = generateVerificationCode();
    const expiresAt = moment().add(OTP_VALIDITY_DURATION, "minutes").toDate();
    return { otp, expiresAt };
}

const verifyOTP = (inputOTP: string, storedOTP: string, expiresAt: Date): boolean => {
    if (moment().isAfter(expiresAt)) {
        return false; // OTP expired
    }
    return inputOTP === storedOTP;
}

export { generateOTP, verifyOTP };