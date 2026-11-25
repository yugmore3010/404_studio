import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Self-hosted @fontsource weights (font-display: swap)
import "@fontsource/unbounded/300.css";
import "@fontsource/unbounded/400.css";
import "@fontsource/unbounded/500.css";
import "@fontsource/unbounded/700.css";

import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";

import "@fontsource/jetbrains-mono/200.css";
import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import "@fontsource/doto/200.css";
import "@fontsource/doto/400.css";
import "@fontsource/doto/700.css";

import "@fontsource/ibm-plex-mono/400.css";

import "@/styles/globals.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
