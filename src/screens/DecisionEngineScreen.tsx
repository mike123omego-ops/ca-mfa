import { useEffect, useState } from "react";
import { Box, Fade, LinearProgress, Stack, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import type { EngineResult } from "../engine/types";

interface Props {
  result: EngineResult;
  onDone: () => void;
}

const STEP_MS = 550;

export default function DecisionEngineScreen({ result, onDone }: Props) {
  const [visibleCount, setVisibleCount] = useState(0);
  const steps = result.stepsEvaluated;

  useEffect(() => {
    if (visibleCount >= steps.length) {
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleCount((c) => c + 1), STEP_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleCount]);

  const progress = (visibleCount / steps.length) * 100;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#0f172a",
        color: "#f8fafc",
        px: 3,
      }}
    >
      <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
        Evaluating your context…
      </Typography>
      <Typography variant="body2" color="#94a3b8" sx={{ mb: 4 }}>
        Applying the CA-MFA decision engine (Section 4.10.6) in priority order
      </Typography>

      <Box sx={{ width: 420, maxWidth: "90vw" }}>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ mb: 3, height: 6, borderRadius: 3, bgcolor: "#1e293b" }}
        />
        <Stack spacing={1.2}>
          {steps.slice(0, visibleCount).map((s) => (
            <Fade in key={s.ruleId}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                {s.fired ? (
                  <CheckCircleIcon sx={{ color: "#4ade80" }} fontSize="small" />
                ) : (
                  <RadioButtonUncheckedIcon sx={{ color: "#475569" }} fontSize="small" />
                )}
                <Typography
                  variant="body2"
                  sx={{ color: s.fired ? "#f8fafc" : "#64748b", fontWeight: s.fired ? 600 : 400 }}
                >
                  {s.label}
                  {s.fired ? " — rule triggered" : " — condition not met, checking next rule"}
                </Typography>
              </Stack>
            </Fade>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
