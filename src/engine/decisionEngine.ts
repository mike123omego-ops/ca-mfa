/**
 * CA-MFA Recommendation Algorithm
 *
 * This is a direct port of the pseudocode in Chapter Four, Section 4.10.9,
 * and the extended decision matrix in Table 4.30. The prototype is not an
 * independent design — per Section 4.10.10, it implements this framework's
 * decision logic unchanged; only the interface differs.
 *
 * Priority order (Table 4.29, derived from Table 4.18):
 *   1. Internet connectivity reliability   (68.8%)
 *   2. Device type and availability         (43.8%)
 *   3. Ease of account recovery / technical knowledge (tied, 28.1%)
 *   5. Occupation and data sensitivity      (21.9%)
 *   6. Offline capability                   (9.4%)
 *   7. Cost                                 (6.3%)
 *
 * NOTE: security_need is checked first in the pseudocode because a
 * high-security context overrides the general priority order — see
 * Section 4.10.6 ("when two context factors conflict, the engine has a
 * principled way of choosing which one wins").
 */
import { classifyContext } from "./classify";
import type { ContextProfiles, EngineResult, Recommendation, RuleId, UserContext } from "./types";

interface RuleDef {
  id: RuleId;
  label: string;
  test: (ctx: UserContext, profiles: ContextProfiles) => boolean;
  build: (ctx: UserContext, profiles: ContextProfiles) => Omit<Recommendation, "ruleId" | "ruleLabel">;
}

const RULES: RuleDef[] = [
  {
    id: "R1_HIGH_SECURITY",
    label: "Step 2 — Security need = High",
    test: (_ctx, profiles) => profiles.securityProfile === "High",
    build: () => ({
      primaryMethod: "Biometric authentication",
      recoveryMethod: "Backup recovery codes issued at enrolment",
      fallbackMethod: "Email OTP (Hardware security key offered as a phishing-resistant upgrade path)",
      explanation:
        "You indicated a high security need for sensitive financial or business data. 46.9% of survey respondents most trust biometrics for this kind of data — far more than any other method — so it is recommended as primary, with a hardware key offered as an upgrade for anyone prepared to register one.",
      evidence: "Table 4.20 — 46.9% trust biometrics vs 6.3% hardware key for sensitive data.",
    }),
  },
  {
    id: "R2_POOR_CONNECTIVITY",
    label: "Step 3 — Connectivity = Poor",
    test: (_ctx, profiles) => profiles.connectivityProfile === "Low",
    build: () => ({
      primaryMethod: "Offline-capable authenticator app",
      recoveryMethod: "Backup recovery codes",
      fallbackMethod: "SMS OTP (flagged as delay-prone)",
      explanation:
        "Your internet and mobile network reliability are both rated low. 84.4% of respondents report occasional delayed or undelivered OTPs, so an authenticator app — which generates codes offline — is recommended over SMS, even though SMS remains what most people pick out of habit (56.3%).",
      evidence: "Table 4.12 — 84.4% report OTP delays; Table 4.19 — 56.3% still pick SMS OTP by habit.",
    }),
  },
  {
    id: "R3_RECOVERY_NEED",
    label: "Step 4 — Recovery need = High (prior lockout)",
    test: (_ctx, profiles) => profiles.recoveryProfile === "High",
    build: (ctx) => ({
      primaryMethod: `Your current method, retained (${ctx.currentMethod})`,
      recoveryMethod: "Email-based recovery link, with backup codes as a secondary option",
      fallbackMethod: "Backup recovery codes",
      explanation:
        "You have previously been locked out of an account due to an MFA issue. 59.4% of respondents share this experience. Rather than adding the friction of a new method on top of an existing problem, the framework keeps your current method and strengthens recovery around it instead.",
      evidence: "Table 4.13 — 59.4% have been locked out; Table 4.25 — 57.9% of those prefer email recovery.",
    }),
  },
  {
    id: "R4_DEVICE_CHANGE",
    label: "Step 5 — Device profile = Frequent change",
    test: (_ctx, profiles) => profiles.deviceProfile === "Frequent change",
    build: () => ({
      primaryMethod: "Email OTP or Authenticator app",
      recoveryMethod: "A secondary device pre-registered as backup",
      fallbackMethod: "Authenticator app",
      explanation:
        "You change devices or SIM cards frequently. SMS OTP is tied to a phone number and is excluded as a primary option, since SIM-related issues and device replacement together account for a meaningful share of reported MFA failures.",
      evidence: "Table 4.14 & 4.22 — SIM-related issues and device replacement are recurring failure causes.",
    }),
  },
  {
    id: "R5_LOW_LITERACY",
    label: "Step 6 — Technical knowledge = Low",
    test: (ctx) => ctx.technicalKnowledge === "Low",
    build: () => ({
      primaryMethod: "Device-based biometrics",
      recoveryMethod: "Plainly worded recovery codes with step-by-step guidance",
      fallbackMethod: "Email OTP",
      explanation:
        "You rated your technical familiarity with authentication tools as low. Biometrics is already the second most-used method in the survey (56.3%) and needs the least active setup, so it is recommended over methods that require configuring an external app.",
      evidence: "Table 4.9 — biometrics is the 2nd most-used method (56.3%).",
    }),
  },
  {
    id: "R6_DEFAULT",
    label: "Step 7 — No dominant context factor (default)",
    test: () => true,
    build: () => ({
      primaryMethod: "Email OTP",
      recoveryMethod: "Backup recovery codes",
      fallbackMethod: "SMS OTP",
      explanation:
        "None of your context factors dominate strongly enough to trigger a specialised rule. Email OTP was chosen by 56.3% of respondents as the method that best balances security and everyday convenience, so it is recommended as the balanced default.",
      evidence: "Table 4.23 — Email OTP chosen by 56.3% for balance; Table 4.9 — 2nd most-used method overall (65.6%).",
    }),
  },
];

export function runCaMfaEngine(context: UserContext): EngineResult {
  const profiles = classifyContext(context);

  // IF/ELSE IF semantics (Section 4.10.9): stop at the first rule that
  // fires, exactly as the pseudocode's ordered conditional chain does.
  const stepsEvaluated: EngineResult["stepsEvaluated"] = [];
  let recommendation: Recommendation | null = null;

  for (const rule of RULES) {
    if (recommendation) break;
    const fired = rule.test(context, profiles);
    stepsEvaluated.push({ ruleId: rule.id, label: rule.label, fired });
    if (fired) {
      recommendation = { ruleId: rule.id, ruleLabel: rule.label, ...rule.build(context, profiles) };
    }
  }

  if (!recommendation) {
    // Unreachable: R6_DEFAULT.test always returns true.
    throw new Error("CA-MFA engine failed to produce a recommendation");
  }

  return { context, profiles, recommendation, stepsEvaluated };
}
