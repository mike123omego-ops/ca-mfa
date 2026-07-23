import type { UserContext } from "./types";

export const DEFAULT_CONTEXT: UserContext = {
  occupation: "Student",
  deviceType: "Android Smartphone",
  internetConnectivity: 4,
  mobileNetworkReliability: 4,
  securityNeed: "Medium",
  everLockedOut: false,
  recoveryPriority: 4,
  technicalKnowledge: "Medium",
  frequentDeviceOrSimChange: false,
  costSensitive: false,
  currentMethod: "SMS One-Time Password (OTP)",
};

export const OCCUPATIONS = [
  "Student",
  "Freelancer / Self-Employed",
  "Private Sector Employee",
  "Business Owner / Entrepreneur",
  "Other",
] as const;

export const DEVICE_TYPES = [
  "Android Smartphone",
  "iPhone / iOS Device",
  "Windows Laptop or Desktop",
  "Multiple devices",
] as const;

export const CURRENT_METHODS = [
  "SMS One-Time Password (OTP)",
  "Email OTP",
  "Biometric Authentication",
  "Authenticator App",
  "Push Notification",
  "Hardware Security Key",
  "I do not currently use MFA",
] as const;
