import { Box, Button, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import type { EngineResult } from "../engine/types";

interface Props {
  result: EngineResult;
  onRestart: () => void;
  onBack: () => void;
}

function StageCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #e2e8f0", width: "100%" }}>
      <Typography variant="overline" color="text.secondary">
        {label}
      </Typography>
      {children}
    </Paper>
  );
}

export default function FrameworkExplanationScreen({ result, onRestart, onBack }: Props) {
  const { context, profiles, recommendation } = result;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f1f5f9", py: 6 }}>
      <Container maxWidth="sm">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          How the Framework Decided
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          The prototype is not an independent design — it implements the
          CA-MFA Framework's six layers unchanged (Section 4.10.10). This
          trace shows your recommendation moving through every layer.
        </Typography>

        <Stack spacing={0} alignItems="center">
          <StageCard label="Layer 1 — Collected Context">
            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 1 }}>
              <Chip size="small" label={`Occupation: ${context.occupation}`} />
              <Chip size="small" label={`Device: ${context.deviceType}`} />
              <Chip size="small" label={`Internet: ${context.internetConnectivity}/5`} />
              <Chip size="small" label={`Mobile network: ${context.mobileNetworkReliability}/5`} />
              <Chip size="small" label={`Locked out before: ${context.everLockedOut ? "Yes" : "No"}`} />
              <Chip size="small" label={`Security need: ${context.securityNeed}`} />
              <Chip size="small" label={`Recovery priority: ${context.recoveryPriority}/5`} />
              <Chip size="small" label={`Technical knowledge: ${context.technicalKnowledge}`} />
            </Stack>
          </StageCard>

          <ArrowDownwardIcon sx={{ color: "#94a3b8", my: 1 }} />

          <StageCard label="Layer 2 — Classified Profile">
            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 1 }}>
              <Chip size="small" color="primary" variant="outlined" label={`Connectivity: ${profiles.connectivityProfile}`} />
              <Chip size="small" color="primary" variant="outlined" label={`Security: ${profiles.securityProfile}`} />
              <Chip size="small" color="primary" variant="outlined" label={`Recovery: ${profiles.recoveryProfile}`} />
              <Chip size="small" color="primary" variant="outlined" label={`Device: ${profiles.deviceProfile}`} />
              <Chip size="small" color="primary" variant="outlined" label={`User: ${profiles.userProfile}`} />
            </Stack>
          </StageCard>

          <ArrowDownwardIcon sx={{ color: "#94a3b8", my: 1 }} />

          <StageCard label="Layers 3–4 — Risk Assessment &amp; Decision Rule Triggered">
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>{recommendation.ruleLabel}</strong> was the first rule in
              the priority-ordered chain (Table 4.29) whose condition your
              context satisfied.
            </Typography>
          </StageCard>

          <ArrowDownwardIcon sx={{ color: "#94a3b8", my: 1 }} />

          <StageCard label="Layers 5–6 — Recommendation &amp; Guidance">
            <Typography variant="body2" sx={{ mt: 1 }}>
              Primary: <strong>{recommendation.primaryMethod}</strong>
              <br />
              Recovery: <strong>{recommendation.recoveryMethod}</strong>
              <br />
              Fallback: <strong>{recommendation.fallbackMethod}</strong>
            </Typography>
          </StageCard>
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button variant="outlined" onClick={onBack}>
            Back to Recommendation
          </Button>
          <Button variant="contained" onClick={onRestart} sx={{ borderRadius: 3 }}>
            Try Another Context
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
