import { Box, Button, Card, CardContent, Chip, Container, Divider, Stack, Typography } from "@mui/material";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import RestoreIcon from "@mui/icons-material/Restore";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { EngineResult } from "../engine/types";

interface Props {
  result: EngineResult;
  onSeeExplanation: () => void;
  onRestart: () => void;
}

function ResultRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ py: 1.5 }}>
      <Box sx={{ color: "primary.main", mt: 0.3 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}>
          {label}
        </Typography>
        <Typography variant="subtitle1" fontWeight={600}>
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function RecommendationScreen({ result, onSeeExplanation, onRestart }: Props) {
  const { recommendation } = result;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f1f5f9", py: 6 }}>
      <Container maxWidth="sm">
        <Chip label="Recommendation ready" color="success" size="small" sx={{ mb: 2 }} />
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Your CA-MFA Recommendation
        </Typography>

        <Card elevation={0} sx={{ border: "1px solid #e2e8f0", borderRadius: 3, mb: 3 }}>
          <CardContent>
            <ResultRow icon={<FingerprintIcon />} label="Primary Method" value={recommendation.primaryMethod} />
            <Divider />
            <ResultRow icon={<RestoreIcon />} label="Recovery Method" value={recommendation.recoveryMethod} />
            <Divider />
            <ResultRow icon={<SwapHorizIcon />} label="Fallback Method" value={recommendation.fallbackMethod} />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ border: "1px solid #e2e8f0", borderRadius: 3, mb: 3, bgcolor: "#eff6ff" }}>
          <CardContent>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <InfoOutlinedIcon color="primary" fontSize="small" />
              <Typography variant="subtitle2" fontWeight={700}>
                Why this recommendation?
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ mb: 1.5 }}>
              {recommendation.explanation}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Evidence: {recommendation.evidence}
            </Typography>
          </CardContent>
        </Card>

        <Stack direction="row" spacing={2}>
          <Button variant="outlined" onClick={onRestart}>
            Start Over
          </Button>
          <Button variant="contained" onClick={onSeeExplanation} sx={{ borderRadius: 3 }}>
            See How This Was Decided
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
