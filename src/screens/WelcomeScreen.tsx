import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SchoolIcon from "@mui/icons-material/School";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ShieldIllustration from "../components/ShieldIllustration";
import FrameworkModal from "../components/FrameworkModal";

const OBJECTIVES = [
  "Collect user context relevant to authentication decisions.",
  "Classify user context into meaningful profiles.",
  "Evaluate security, usability, and recovery requirements.",
  "Apply the CA-MFA decision engine.",
  "Recommend an appropriate MFA method.",
  "Provide recovery options, fallback methods, and an explanation of the recommendation.",
];

const WORKFLOW = [
  "User Context",
  "Context Collection",
  "Context Classification",
  "Risk Assessment",
  "Decision Engine",
  "Recommendation",
  "User Guidance",
];

const DEMONSTRATES = [
  "Context-aware authentication recommendation",
  "Evidence-based decision rules",
  "Explainable recommendation process",
  "Recovery and fallback planning",
  "Implementation of the proposed CA-MFA Framework",
  "Design Science Research artefact",
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Typography variant="h5" fontWeight={700} gutterBottom>
      {children}
    </Typography>
  );
}

export default function WelcomeScreen({ onStart }: { onStart: () => void }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#f8fafc",
          py: { xs: 6, md: 9 },
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            alignItems="center"
          >
            <Box sx={{ flex: { md: "0 0 58%" } }}>
              <Typography variant="overline" sx={{ color: "#60a5fa", letterSpacing: 1.5 }}>
                MSc Cyber Security Dissertation Prototype
              </Typography>
              <Typography variant="h3" fontWeight={800} sx={{ mt: 1, mb: 2, lineHeight: 1.15 }}>
                Context-Aware Multi-Factor Authentication (CA-MFA) Prototype
              </Typography>
              <Typography variant="h6" sx={{ color: "#cbd5e1", fontWeight: 400, mb: 4 }}>
                A Decision-Support Prototype for Context-Aware MFA Recommendation
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={onStart}
                  sx={{ px: 4, py: 1.4, borderRadius: 3, fontSize: "1rem" }}
                >
                  Start Prototype
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => setModalOpen(true)}
                  sx={{
                    px: 4,
                    py: 1.4,
                    borderRadius: 3,
                    fontSize: "1rem",
                    color: "#f8fafc",
                    borderColor: "#475569",
                    "&:hover": { borderColor: "#94a3b8", bgcolor: "rgba(255,255,255,0.05)" },
                  }}
                >
                  Learn About the Framework
                </Button>
              </Stack>
            </Box>
            <Box sx={{ flex: { md: "0 0 38%" }, width: "100%" }}>
              <Box sx={{ maxWidth: 340, mx: "auto" }}>
                <ShieldIllustration />
              </Box>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Welcome */}
      <Container maxWidth="md" sx={{ py: 6 }}>
        <SectionHeading>Welcome</SectionHeading>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Welcome to the Context-Aware Multi-Factor Authentication (CA-MFA)
          Prototype. This prototype demonstrates the implementation of the
          proposed CA-MFA Framework, developed as part of an MSc Cyber
          Security dissertation. It evaluates a user's contextual
          information — including connectivity, device availability,
          security requirements, recovery needs, and technical experience —
          to recommend the most appropriate Multi-Factor Authentication
          (MFA) method.
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Unlike traditional authentication systems that apply the same
          authentication method to every user, this prototype uses a
          context-aware decision engine to generate personalised
          recommendations supported by recovery and fallback options.
        </Typography>
        <Typography sx={{ fontStyle: "italic", color: "text.secondary" }}>
          This prototype is intended for academic demonstration purposes
          only and does not perform real user authentication.
        </Typography>
      </Container>

      <Divider />

      {/* Objectives */}
      <Box sx={{ bgcolor: "#f8fafc", py: 6 }}>
        <Container maxWidth="md">
          <SectionHeading>Prototype Objectives</SectionHeading>
          <Stack spacing={1.2} sx={{ mt: 2 }}>
            {OBJECTIVES.map((o) => (
              <Stack direction="row" spacing={1.5} key={o} alignItems="flex-start">
                <CheckCircleIcon color="primary" fontSize="small" sx={{ mt: 0.3 }} />
                <Typography color="text.secondary">{o}</Typography>
              </Stack>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Workflow */}
      <Container maxWidth="md" sx={{ py: 6 }}>
        <SectionHeading>Framework Workflow</SectionHeading>
        <Paper elevation={0} sx={{ mt: 2, p: 4, border: "1px solid #e2e8f0", borderRadius: 3 }}>
          <Stack spacing={0.5} alignItems="center">
            {WORKFLOW.map((step, i) => (
              <Box key={step} sx={{ textAlign: "center" }}>
                <Typography
                  sx={{
                    px: 3,
                    py: 1,
                    borderRadius: 2,
                    bgcolor: i === 0 || i === WORKFLOW.length - 1 ? "#eff6ff" : "primary.main",
                    color: i === 0 || i === WORKFLOW.length - 1 ? "primary.main" : "#fff",
                    fontWeight: 600,
                    border: i === 0 || i === WORKFLOW.length - 1 ? "1px solid #bfdbfe" : "none",
                  }}
                >
                  {step}
                </Typography>
                {i < WORKFLOW.length - 1 && (
                  <ArrowDownwardIcon sx={{ color: "#94a3b8", my: 0.5 }} fontSize="small" />
                )}
              </Box>
            ))}
          </Stack>
        </Paper>
      </Container>

      <Divider />

      {/* Demonstrates */}
      <Box sx={{ bgcolor: "#f8fafc", py: 6 }}>
        <Container maxWidth="md">
          <SectionHeading>What this Prototype Demonstrates</SectionHeading>
          <Stack
            direction="row"
            flexWrap="wrap"
            sx={{ mt: 1, mx: -1.5 }}
          >
            {DEMONSTRATES.map((d) => (
              <Box key={d} sx={{ width: { xs: "100%", sm: "50%" }, px: 1.5, py: 0.75 }}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <CheckCircleIcon sx={{ color: "#16a34a", mt: 0.3 }} fontSize="small" />
                  <Typography color="text.secondary">{d}</Typography>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Research information */}
      <Container maxWidth="md" sx={{ py: 6 }}>
        <SectionHeading>Research Information</SectionHeading>
        <Paper elevation={0} sx={{ mt: 2, p: 4, border: "1px solid #e2e8f0", borderRadius: 3 }}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <SchoolIcon color="primary" sx={{ fontSize: 36, mt: 0.5 }} />
            <Stack spacing={1.5}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  DISSERTATION TITLE
                </Typography>
                <Typography variant="subtitle1" fontWeight={700}>
                  A Context-Aware Framework for Multi-Factor Authentication
                  Selection Using User Context
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  AUTHOR
                </Typography>
                <Typography variant="subtitle1" fontWeight={700}>
                  Michael Chika Omego
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  MSc Cyber Security &middot; University of Sunderland
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Academic Year: 2025/2026
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Paper>
      </Container>

      {/* Research notice */}
      <Box sx={{ bgcolor: "#fffbeb", py: 5, borderTop: "1px solid #fde68a", borderBottom: "1px solid #fde68a" }}>
        <Container maxWidth="md">
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <WarningAmberIcon sx={{ color: "#b45309", mt: 0.3 }} />
            <Box>
              <Typography variant="subtitle1" fontWeight={700} sx={{ color: "#92400e" }}>
                Academic Research Prototype
              </Typography>
              <Typography variant="body2" sx={{ color: "#92400e", mt: 0.5 }}>
                This application is a research prototype developed solely
                for academic purposes. It demonstrates the implementation of
                the proposed Context-Aware Multi-Factor Authentication
                (CA-MFA) Framework. The prototype simulates context-aware
                decision-making and recommendation generation but does not
                perform real authentication, user verification, or access
                control.
              </Typography>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: 7, textAlign: "center" }}>
        <Button
          variant="contained"
          size="large"
          onClick={onStart}
          sx={{ px: 6, py: 1.6, borderRadius: 3, fontSize: "1.05rem" }}
        >
          Start Context Assessment
        </Button>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          Estimated completion time: 2–3 minutes
        </Typography>
      </Box>

      <FrameworkModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Box>
  );
}
