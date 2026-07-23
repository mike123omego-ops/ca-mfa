import {
  Box,
  Button,
  Container,
  Divider,
  FormControlLabel,
  MenuItem,
  Paper,
  Slider,
  Stack,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import type { UserContext } from "../engine/types";
import { CURRENT_METHODS, DEVICE_TYPES, OCCUPATIONS } from "../engine/defaults";

interface Props {
  context: UserContext;
  onChange: (next: UserContext) => void;
  onSubmit: () => void;
  onBack: () => void;
}

function Field({ n, title, sourceHint, children }: { n: number; title: string; sourceHint: string; children: React.ReactNode }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" fontWeight={600}>
        {n}. {title}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
        {sourceHint}
      </Typography>
      {children}
    </Box>
  );
}

export default function ContextFormScreen({ context, onChange, onSubmit, onBack }: Props) {
  const set = <K extends keyof UserContext>(key: K, value: UserContext[K]) =>
    onChange({ ...context, [key]: value });

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f1f5f9", py: 5 }}>
      <Container maxWidth="sm">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Tell us about your context
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          These questions mirror Layer 1 of the CA-MFA Framework (Table 4.28)
          — the same variables the survey instrument collected in Chapter
          Three.
        </Typography>

        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0" }}>
          <Field n={1} title="Occupation" sourceHint="Layer 1 — Section A of the survey">
            <TextField
              select
              fullWidth
              size="small"
              value={context.occupation}
              onChange={(e) => set("occupation", e.target.value as UserContext["occupation"])}
            >
              {OCCUPATIONS.map((o) => (
                <MenuItem key={o} value={o}>
                  {o}
                </MenuItem>
              ))}
            </TextField>
          </Field>

          <Field n={2} title="Primary device" sourceHint="Layer 1 — Section B of the survey">
            <TextField
              select
              fullWidth
              size="small"
              value={context.deviceType}
              onChange={(e) => set("deviceType", e.target.value as UserContext["deviceType"])}
              sx={{ mb: 1 }}
            >
              {DEVICE_TYPES.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </TextField>
            <FormControlLabel
              control={
                <Switch
                  checked={context.frequentDeviceOrSimChange}
                  onChange={(e) => set("frequentDeviceOrSimChange", e.target.checked)}
                />
              }
              label="I change devices or SIM cards frequently"
            />
          </Field>

          <Field n={3} title="Internet connection reliability" sourceHint="Layer 1 — Section D (1 = Very Poor, 5 = Excellent)">
            <Slider
              value={context.internetConnectivity}
              min={1}
              max={5}
              step={1}
              marks
              valueLabelDisplay="auto"
              onChange={(_, v) => set("internetConnectivity", v as UserContext["internetConnectivity"])}
            />
          </Field>

          <Field n={4} title="Mobile network reliability for receiving OTPs" sourceHint="Layer 1 — Section D (1 = Very Poor, 5 = Excellent)">
            <Slider
              value={context.mobileNetworkReliability}
              min={1}
              max={5}
              step={1}
              marks
              valueLabelDisplay="auto"
              onChange={(_, v) => set("mobileNetworkReliability", v as UserContext["mobileNetworkReliability"])}
            />
          </Field>

          <Field n={5} title="Have you ever been locked out of an account due to an MFA issue?" sourceHint="Layer 1 — Section D (drives the Recovery Profile)">
            <ToggleButtonGroup
              exclusive
              value={context.everLockedOut ? "yes" : "no"}
              onChange={(_, v) => v && set("everLockedOut", v === "yes")}
              size="small"
            >
              <ToggleButton value="yes">Yes</ToggleButton>
              <ToggleButton value="no">No</ToggleButton>
            </ToggleButtonGroup>
          </Field>

          <Field n={6} title="Which MFA method do you currently use most?" sourceHint="Section C of the survey — used to honour Rule 3 (“retain existing method”)">
            <TextField
              select
              fullWidth
              size="small"
              value={context.currentMethod}
              onChange={(e) => set("currentMethod", e.target.value)}
            >
              {CURRENT_METHODS.map((m) => (
                <MenuItem key={m} value={m}>
                  {m}
                </MenuItem>
              ))}
            </TextField>
          </Field>

          <Field n={7} title="How important is security to you when choosing an authentication method?" sourceHint="Layer 1 — Section E">
            <ToggleButtonGroup
              exclusive
              value={context.securityNeed}
              onChange={(_, v) => v && set("securityNeed", v)}
              size="small"
              fullWidth
            >
              <ToggleButton value="Low">Low</ToggleButton>
              <ToggleButton value="Medium">Medium</ToggleButton>
              <ToggleButton value="High">High (sensitive financial/business data)</ToggleButton>
            </ToggleButtonGroup>
          </Field>

          <Field n={8} title="How much do you value simple, reliable account recovery?" sourceHint="Layer 1 — Section F (1 = Not important, 5 = Essential)">
            <Slider
              value={context.recoveryPriority}
              min={1}
              max={5}
              step={1}
              marks
              valueLabelDisplay="auto"
              onChange={(_, v) => set("recoveryPriority", v as UserContext["recoveryPriority"])}
            />
          </Field>

          <Field n={9} title="How would you rate your technical / digital literacy with authentication tools?" sourceHint="Layer 1 — Section G">
            <ToggleButtonGroup
              exclusive
              value={context.technicalKnowledge}
              onChange={(_, v) => v && set("technicalKnowledge", v)}
              size="small"
              fullWidth
            >
              <ToggleButton value="Low">Low</ToggleButton>
              <ToggleButton value="Medium">Medium</ToggleButton>
              <ToggleButton value="High">High</ToggleButton>
            </ToggleButtonGroup>
          </Field>

          <Divider sx={{ my: 2 }} />

          <Field n={10} title="Is cost a major concern when choosing an MFA method?" sourceHint="Collected per the algorithm's input list (Section 4.10.9) — the lowest-ranked factor (6.3%, Table 4.29) and not yet an active branch in the rule set">
            <FormControlLabel
              control={
                <Switch
                  checked={context.costSensitive}
                  onChange={(e) => set("costSensitive", e.target.checked)}
                />
              }
              label="Yes, cost matters to me"
            />
          </Field>
        </Paper>

        <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
          <Button onClick={onBack}>Back</Button>
          <Button variant="contained" size="large" onClick={onSubmit} sx={{ borderRadius: 3, px: 4 }}>
            Run Decision Engine
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
