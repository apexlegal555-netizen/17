import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

/**
 * Global error handler for uncaught runtime errors.
 * In production, integrate with a service like Sentry here.
 */
window.addEventListener("error", (event) => {
  console.error("[Global] Uncaught error:", event.error);
  // TODO: Send to error reporting service (e.g., Sentry, LogRocket)
});

/**
 * Global handler for unhandled promise rejections.
 */
window.addEventListener("unhandledrejection", (event) => {
  console.error("[Global] Unhandled promise rejection:", event.reason);
  // TODO: Send to error reporting service
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    "Failed to find the root element. Ensure index.html contains a <div id='root'></div>."
  );
}

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

