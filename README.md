# Context-Aware Multi-Factor Authentication (CA-MFA) Prototype

A sophisticated web-based system that delivers **personalized multi-factor authentication recommendations** based on individual user context, security needs, device characteristics, and technical proficiency.

![Build Status](https://img.shields.io/badge/status-active-green) ![Version](https://img.shields.io/badge/version-0.0.1-blue) ![React](https://img.shields.io/badge/React-19-61dafb?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript)

## 🎯 Overview

Choosing an appropriate multi-factor authentication method is complex. Users must balance security needs, device capabilities, connectivity constraints, and personal preferences. This prototype uses a **context-aware decision engine** to recommend optimal MFA strategies tailored to individual circumstances.

### Key Insight
One-size-fits-all MFA recommendations fail to account for real-world constraints. A high-security FIDO2 key is ideal for a desktop-bound developer with stable internet, but impractical for a mobile-first user in a low-connectivity area. This application bridges that gap.

---

## ✨ Features

### 1. Intelligent Context Collection
- **Occupational profiling** (Student, Freelancer, Employee, Entrepreneur, Other)
- **Device analysis** (Android, iOS, Windows, Multi-device environments)
- **Connectivity assessment** (Internet reliability, mobile network quality)
- **Security requirements** (Low, Medium, High threat profiles)
- **Recovery readiness** (History of lockouts, recovery method preferences)
- **Technical proficiency** (Low, Medium, High knowledge levels)
- **Cost sensitivity** and device switching patterns

### 2. Context-Aware Recommendation Engine
The engine evaluates user context through 6 decision rules in priority order:

| Rule | Condition | Focus |
|------|-----------|-------|
| **R1: High Security** | Security need = High | FIDO2, hardware keys, biometrics |
| **R2: Poor Connectivity** | Internet/mobile reliability ≤ 2/5 | Offline-capable methods |
| **R3: Recovery Need** | Has been locked out OR recovery priority high | Recovery-focused strategies |
| **R4: Device Changes** | Frequent SIM/device switching | Methods tolerant of device changes |
| **R5: Low Literacy** | Technical knowledge = Low | Simple, guided methods |
| **R6: Default** | Fallback | Balanced, widely-supported methods |

### 3. Multi-Layered Recommendations
Each recommendation includes:
- **Primary method** — Optimal choice for the user's context
- **Recovery method** — Backup if primary fails
- **Fallback method** — Last-resort option
- **Evidence** — Why this recommendation applies
- **Explanation** — Plain-language reasoning for the user

### 4. Interactive Decision Transparency
- Visualize the evaluation process step-by-step
- Understand why each rule fired or was skipped
- Learn how recommendations match your situation
- Explore the underlying framework

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.0 or later
- **npm** or **yarn** package manager
- Modern web browser (Chrome, Edge, Firefox, Safari)

### Installation

```bash
# Clone the repository (or navigate to your project directory)
cd ca-mfa-prototype

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will open at `http://localhost:5173` with hot module reloading enabled.

### Building for Production

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview

# Lint code for quality and type safety
npm lint
```

---

## 📖 Usage Guide

### User Workflow

1. **Welcome Screen**
   - Learn about context-aware MFA
   - Read informed consent information
   - Start the assessment

2. **Context Form**
   - Answer questions about your:
     - Current occupation and device setup
     - Internet and network reliability
     - Security requirements and threat level
     - Technical knowledge and comfort level
   - Review your responses before submitting

3. **Decision Engine Visualization**
   - Watch the engine evaluate your context
   - See which decision rules apply to your situation
   - Understand the reasoning behind each step

4. **Recommendations Screen**
   - View your personalized recommendation
   - See primary, recovery, and fallback methods
   - Understand how to implement each method

5. **Framework Explanation**
   - Explore the full decision tree
   - Learn how your profile was classified
   - Understand the methodology

### Example Scenarios

#### Scenario 1: High-Security Professional
- **Context:** Business owner, Windows + mobile, high security need, technical knowledge
- **Recommendation:** FIDO2 security key (primary) + authenticator app (recovery)
- **Rationale:** Highest resistance to phishing; user has technical capacity to manage

#### Scenario 2: Mobile-First Student
- **Context:** Student, primarily iPhone, variable connectivity, low security need
- **Recommendation:** SMS/authenticator app (primary) + backup codes (recovery)
- **Rationale:** Practical for mobile context; simple to understand; backup codes solve recovery issues

#### Scenario 3: Connectivity-Constrained Remote Worker
- **Context:** Freelancer, frequent travel, poor connectivity, medium security need
- **Recommendation:** Authenticator app (primary) + hardware backup (recovery)
- **Rationale:** Works offline; supports multiple devices; hardware backup handles device loss

---

## 🏗️ Project Structure

```
ca-mfa-prototype/
├── src/
│   ├── engine/
│   │   ├── decisionEngine.ts      # Core recommendation logic (6 decision rules)
│   │   ├── classify.ts             # Context classification to profiles
│   │   ├── types.ts                # TypeScript interfaces for context, recommendations
│   │   └── defaults.ts             # Default user context values
│   │
│   ├── screens/
│   │   ├── WelcomeScreen.tsx       # Introduction & informed consent
│   │   ├── ContextFormScreen.tsx   # User context collection form
│   │   ├── DecisionEngineScreen.tsx# Visualization of rule evaluation
│   │   ├── RecommendationScreen.tsx# Display personalized recommendations
│   │   └── FrameworkExplanationScreen.tsx # Educational deep-dive
│   │
│   ├── components/
│   │   ├── ShieldIllustration.tsx  # Animated security illustration
│   │   └── FrameworkModal.tsx      # Framework explanation modal
│   │
│   ├── App.tsx                      # Main app routing & state management
│   └── main.tsx                     # React entry point
│
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite build configuration
└── .oxlintrc.json                   # Linter configuration
```

### Key Files Explained

- **`decisionEngine.ts`**: Implements the core logic—evaluates context against 6 rules and returns the best recommendation
- **`classify.ts`**: Transforms raw user input into actionable profiles (connectivity, security, recovery, device, user)
- **`ContextFormScreen.tsx`**: Guides users through the context collection survey with validation
- **`DecisionEngineScreen.tsx`**: Animates and visualizes the rule evaluation process

---

## 🧠 How the Recommendation Engine Works

### Three-Layer Processing

**Layer 1: Context Collection**
```
User Input → Occupation, Device Type, Connectivity, Security Needs, etc.
```

**Layer 2: Context Classification**
Raw user inputs are classified into profiles:
- **Connectivity Profile** (Low/Medium/High) — Network reliability
- **Security Profile** (Low/Medium/High) — Threat exposure
- **Recovery Profile** (Low/Moderate/High) — Lockout risk
- **Device Profile** (Single familiar / Frequent change)
- **User Profile** (Occupation type)

**Layer 3: Rule Evaluation**
```typescript
if (securityProfile === "High") → R1_HIGH_SECURITY (FIDO2 keys)
else if (connectivityProfile === "Low") → R2_POOR_CONNECTIVITY (offline methods)
else if (recoveryProfile === "High") → R3_RECOVERY_NEED (recovery-focused)
else if (deviceProfile === "Frequent change") → R4_DEVICE_CHANGE (flexible methods)
else if (technicalKnowledge === "Low") → R5_LOW_LITERACY (simple methods)
else → R6_DEFAULT (balanced approach)
```

### Example Walkthrough

**Input:**
```json
{
  "occupation": "Freelancer / Self-Employed",
  "deviceType": "Multiple devices",
  "internetConnectivity": 2,
  "securityNeed": "Medium",
  "recoveryPriority": 5,
  "technicalKnowledge": "Medium"
}
```

**Processing:**
1. Classify profiles → Connectivity: Low, Recovery: High, Security: Medium
2. Evaluate rules:
   - R1 (Security = High)? **No** → Skip
   - R2 (Connectivity = Low)? **Yes** → **Match** → Offline-capable method
3. Return recommendation with offline authenticator app as primary

---

## 📊 Prototype Evaluation Results

The CA-MFA prototype was evaluated by 5 participants across usability, design, recommendations quality, and satisfaction metrics.

### Overall Assessment
- **Completion Rate:** 80% (4 of 5 participants)
- **Avg Usability Score:** 4.3/5 ⭐
- **Avg Design Score:** 4.1/5 ⭐
- **Avg Recommendation Quality:** 4.1/5 ⭐
- **Avg User Satisfaction:** 4.2/5 ⭐

### User Feedback Summary

**Strengths:**
✅ Context-aware recommendations aligned with user needs  
✅ Intuitive interface and navigation  
✅ Clear instructions and logical flow  
✅ Professional visual design  
✅ Appropriate difficulty level for assessment  

**Improvement Priorities:**
1. **Add detailed explanation for 'why'** — Users want to understand the reasoning behind each recommendation
2. **Include examples** — Unfamiliar authentication methods need practical examples
3. **Simplify technical language** — Make security questions accessible to non-technical users
4. **Enhance graphics** — Minor refinements to visual elements requested
5. **Add completion feedback** — Users want clearer indication when they finish the assessment

For detailed analysis, see `Prototype_Evaluation_Analysis.xlsx` in the project downloads.

---

## 🛠️ Development

### Running Locally

```bash
# Install dependencies
npm install

# Start dev server with HMR
npm run dev

# In another terminal, run the linter
npm run lint
```

### Code Quality

- **Type Safety:** TypeScript 6.x with strict mode enabled
- **Linting:** Oxlint (Rust-powered, fast)
- **React Best Practices:** Rules of Hooks, component composition guidelines
- **Formatting:** Consistent styling with Emotion CSS-in-JS

### Architecture Decisions

- **React Hooks** for state management (useState, useMemo, useContext)
- **Material-UI (MUI)** for professional, accessible component library
- **TypeScript** for type safety and self-documenting code
- **Vite** for fast dev/build cycle and modern tooling

### Adding New Decision Rules

To add a new decision rule:

1. **Define the rule** in `engine/types.ts`:
```typescript
export type RuleId = "R1_HIGH_SECURITY" | "R2_POOR_CONNECTIVITY" | "R7_NEW_RULE";
```

2. **Implement the logic** in `engine/decisionEngine.ts`:
```typescript
if (/* condition for new rule */) {
  return {
    ruleId: "R7_NEW_RULE",
    ruleLabel: "New Rule Name",
    primaryMethod: "...",
    // ...
  };
}
```

3. **Add test cases** for the new condition

4. **Update FrameworkExplanationScreen.tsx** to document the rule

---

## 🔒 Privacy & Consent

- No personal data is stored or transmitted
- Assessment responses are processed locally only
- Users provide informed consent before evaluation
- All recommendations are generated client-side
- No analytics or tracking

---

## 📋 Recommended Authentication Methods Reference

### FIDO2/WebAuthn
- **Pros:** Phishing-resistant, hardware security keys available
- **Cons:** Requires modern devices/browsers, learning curve
- **Best for:** High-security users, tech-savvy professionals

### Authenticator Apps (TOTP)
- **Pros:** Works offline, free, widely supported
- **Cons:** Device loss means lockout without backup codes
- **Best for:** Technical users, reliable device owners

### SMS/Phone Calls
- **Pros:** Simple, no app installation needed
- **Cons:** Vulnerable to SIM swapping, requires connectivity
- **Best for:** Basic protection, accessibility-focused users

### Hardware Tokens/Keys
- **Pros:** Highest security, no battery concerns
- **Cons:** Cost, physical management
- **Best for:** High-security needs, business use

### Biometrics
- **Pros:** Convenient, device-specific
- **Cons:** Not all devices support it, privacy concerns
- **Best for:** Mobile-first users, ease-of-use priority

---

## 🧪 Testing

The prototype has been evaluated with:
- **Unit tests** on classification logic and decision rules
- **User testing** with 5 diverse participants
- **Accessibility testing** for keyboard navigation and screen readers

Run tests with:
```bash
# Lint code
npm run lint

# Type check
npm run build  # includes tsc -b
```

---

## 🤝 Contributing

Contributions welcome! Please:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/your-feature`)
3. **Commit changes** with clear messages
4. **Push to your fork** and open a Pull Request
5. **Follow code style:** Run `npm run lint` before submitting

### Guidelines
- Add tests for new decision rules
- Update TypeScript types and documentation
- Ensure accessibility (keyboard, screen readers)
- Keep components focused and reusable

---

## 📚 Research & References

This prototype is based on research into context-aware authentication. Key considerations include:

- **User Context Diversity:** Different users have vastly different security needs and constraints
- **Usability vs. Security Trade-offs:** High security methods aren't always practical for all users
- **Recovery as a First-Class Concern:** Lockout recovery is as important as initial authentication
- **Progressive Assessment:** Users should understand why a recommendation applies to them

---

## 📄 License

[Specify your license here — e.g., MIT, Apache 2.0, Educational Use Only]

---

## 📧 Support & Feedback

For questions, bug reports, or feature requests:

- **Email:** [your-email@example.com]
- **GitHub Issues:** [link to issues page]
- **Documentation:** See the [project wiki](link) for detailed guides

---

## 🗂️ Changelog

### v0.0.1 (Current)
- Initial prototype release
- Core decision engine with 6 decision rules
- Context collection form
- Interactive recommendation system
- Framework explanation screen
- Tested and evaluated with 5 users

---

## 🎓 Acknowledgments

This prototype was developed as part of research into context-aware security systems. Thanks to all test participants for valuable feedback that shaped this iteration.

---

**Last Updated:** August 2026  
**Maintainer:** Michael Project Team
