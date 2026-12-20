import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/nunito/latin-500.css";
import "@fontsource/nunito/latin-600.css";
import "@fontsource/nunito/latin-700.css";
import "@fontsource/nunito/latin-800.css";
import "@fontsource/nunito/latin-ext-500.css";
import "@fontsource/nunito/latin-ext-600.css";
import "@fontsource/nunito/latin-ext-700.css";
import "@fontsource/nunito/latin-ext-800.css";
import { restoreAuth } from "./lib/auth";
import { loadContent } from "./lib/content";
import { prepareNative } from "./lib/native";
import { startReminderAlerts } from "./lib/reminders";
import { prepareSpeech } from "./lib/speech";
import "./lib/theme";
import "./index.css";
import App from "./App.tsx";

await restoreAuth();
await loadContent();
await prepareSpeech();
await prepareNative();
startReminderAlerts();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
