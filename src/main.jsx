import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/archivo/latin-400.css";
import "@fontsource/archivo/latin-500.css";
import "@fontsource/archivo-narrow/latin-500.css";
import "@fontsource/archivo-narrow/latin-600.css";
import "./styles/index.css";
import App from "./App";
import { registrarOffline } from "./offline/registerSW";

registrarOffline();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
