// Layer 1 — Context Collection
// Mirrors Table 4.28 (survey source in brackets)

export type Occupation =
  | "Student"
  | "Freelancer / Self-Employed"
  | "Private Sector Employee"
  | "Business Owner / Entrepreneur"
  | "Other";

export type DeviceType =
  | "Android Smartphone"
  | "iPhone / iOS Device"
  | "Windows Laptop or Desktop"
  | "Multiple devices";

export type Rating1to5 = 1 | 2 | 3 | 4 | 5;

export interface UserContext {
  occupation: Occupation;
  deviceType: DeviceType;
  internetConnectivity: Rating1to5; // Section D
  mobileNetworkReliability: Rating1to5; // Section D
  securityNeed: "Low" | "Medium" | "High"; // Section E
  everLockedOut: boolean; // Section D — drives Recovery Profile
  recoveryPriority: Rating1to5; // Section F
  technicalKnowledge: "Low" | "Medium" | "High"; // Section G
  frequentDeviceOrSimChange: boolean; // Section D primary-cause data
  costSensitive: boolean;
  currentMethod: string; // most-used method today (Table 4.8) — retained under Rule 3
}

// Layer 2 — Context Classification (derived profiles)
export interface ContextProfiles {
  connectivityProfile: "Low" | "Medium" | "High";
  securityProfile: "Low" | "Medium" | "High";
  recoveryProfile: "Low" | "Moderate" | "High";
  deviceProfile: "Single familiar device" | "Frequent change";
  userProfile: Occupation;
}

export type RuleId =
  | "R1_HIGH_SECURITY"
  | "R2_POOR_CONNECTIVITY"
  | "R3_RECOVERY_NEED"
  | "R4_DEVICE_CHANGE"
  | "R5_LOW_LITERACY"
  | "R6_DEFAULT";

export interface Recommendation {
  ruleId: RuleId;
  ruleLabel: string;
  primaryMethod: string;
  recoveryMethod: string;
  fallbackMethod: string;
  explanation: string;
  evidence: string;
}

export interface EngineResult {
  context: UserContext;
  profiles: ContextProfiles;
  recommendation: Recommendation;
  stepsEvaluated: { ruleId: RuleId; label: string; fired: boolean }[];
}
