import type { ContextProfiles, UserContext } from "./types";

// Layer 2 — Context Classification
// Ports Section 4.10.4: connectivity/security/recovery/device/user profiles
// derived from raw survey-style inputs, using the same tiering as
// Table 4.10 / 4.11 (connectivity) and Table 4.13 (recovery/lockout).

export function classifyContext(context: UserContext): ContextProfiles {
  const connectivityScore = Math.min(
    context.internetConnectivity,
    context.mobileNetworkReliability
  );
  const connectivityProfile: ContextProfiles["connectivityProfile"] =
    connectivityScore <= 2 ? "Low" : connectivityScore === 3 ? "Medium" : "High";

  const securityProfile = context.securityNeed;

  const recoveryProfile: ContextProfiles["recoveryProfile"] = context.everLockedOut
    ? "High"
    : context.recoveryPriority >= 4
    ? "Moderate"
    : "Low";

  const deviceProfile: ContextProfiles["deviceProfile"] =
    context.frequentDeviceOrSimChange ? "Frequent change" : "Single familiar device";

  return {
    connectivityProfile,
    securityProfile,
    recoveryProfile,
    deviceProfile,
    userProfile: context.occupation,
  };
}
