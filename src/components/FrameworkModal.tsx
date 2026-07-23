import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const LAYERS = [
  {
    n: 1,
    title: "Context Collection",
    body: "Gathers the raw inputs the rest of the framework depends on — occupation, device availability, connectivity, lockout history, security priority, recovery preference, and technical experience.",
  },
  {
    n: 2,
    title: "Context Classification",
    body: "Converts raw answers into categorical profiles a decision engine can act on — e.g. “poor connectivity” rather than “rated their internet 2 out of 5.”",
  },
  {
    n: 3,
    title: "Risk Assessment",
    body: "Evaluates security, operational, recovery, and usability risk, filtering out methods that are technically strong but operationally unworkable for the user.",
  },
  {
    n: 4,
    title: "Decision Engine",
    body: "Applies a fixed, priority-ordered set of rules (Table 4.29) so that when context factors conflict, the engine has a principled basis for choosing which one wins.",
  },
  {
    n: 5,
    title: "Recommendation",
    body: "Produces a three-part output — a primary method, a recovery method, and a fallback — rather than a single method name, since no one option suits every scenario.",
  },
  {
    n: 6,
    title: "Guidance",
    body: "Delivers a plain-language explanation of why the recommendation was made, so the trade-off is explained to the user rather than silently imposed.",
  },
];

export default function FrameworkModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pr: 1 }}>
        The CA-MFA Framework — Six Layers
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          The prototype is not an independent design; it implements this
          six-layer architecture unchanged (Chapter Four, Section 4.10.2).
          Each layer narrows the decision space until a single, explained
          recommendation remains.
        </Typography>
        <Stack spacing={2.5}>
          {LAYERS.map((l) => (
            <Stack direction="row" spacing={2} key={l.n}>
              <Typography
                sx={{
                  flexShrink: 0,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: "primary.main",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                }}
              >
                {l.n}
              </Typography>
              <Stack>
                <Typography variant="subtitle2" fontWeight={700}>
                  {l.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {l.body}
                </Typography>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
