import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

/**
 * React 18 — createRoot API
 * StrictMode: development'ta potansiyel sorunları erken tespit eder
 * (double-invokes some lifecycle methods to find side effects)
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
