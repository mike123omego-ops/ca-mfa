import { useMemo, useState } from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import WelcomeScreen from "./screens/WelcomeScreen";
import ContextFormScreen from "./screens/ContextFormScreen";
import DecisionEngineScreen from "./screens/DecisionEngineScreen";
import RecommendationScreen from "./screens/RecommendationScreen";
import FrameworkExplanationScreen from "./screens/FrameworkExplanationScreen";
import { DEFAULT_CONTEXT } from "./engine/defaults";
import { runCaMfaEngine } from "./engine/decisionEngine";
import type { EngineResult, UserContext } from "./engine/types";

type Screen = "welcome" | "form" | "engine" | "recommendation" | "explanation";

const theme = createTheme({
  palette: {
    primary: { main: "#2563eb" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
  },
});

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [context, setContext] = useState<UserContext>(DEFAULT_CONTEXT);
  const [result, setResult] = useState<EngineResult | null>(null);

  const runEngine = () => {
    const r = runCaMfaEngine(context);
    setResult(r);
    setScreen("engine");
  };

  const restart = () => {
    setContext(DEFAULT_CONTEXT);
    setResult(null);
    setScreen("welcome");
  };

  const content = useMemo(() => {
    switch (screen) {
      case "welcome":
        return <WelcomeScreen onStart={() => setScreen("form")} />;
      case "form":
        return (
          <ContextFormScreen
            context={context}
            onChange={setContext}
            onSubmit={runEngine}
            onBack={() => setScreen("welcome")}
          />
        );
      case "engine":
        return result && <DecisionEngineScreen result={result} onDone={() => setScreen("recommendation")} />;
      case "recommendation":
        return (
          result && (
            <RecommendationScreen
              result={result}
              onSeeExplanation={() => setScreen("explanation")}
              onRestart={restart}
            />
          )
        );
      case "explanation":
        return (
          result && (
            <FrameworkExplanationScreen
              result={result}
              onBack={() => setScreen("recommendation")}
              onRestart={restart}
            />
          )
        );
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, context, result]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {content}
    </ThemeProvider>
  );
}
