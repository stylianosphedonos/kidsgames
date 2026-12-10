import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { loadContent } from "./lib/content";
import "./lib/theme";
import "./index.css";
import App from "./App.tsx";

await loadContent();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
