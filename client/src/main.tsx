import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./lib/i18n";

console.log("Main.tsx executing...");

const rootElement = document.getElementById("root");
console.log("Root element found:", !!rootElement);

if (rootElement) {
  const root = createRoot(rootElement);
  console.log("React root created, rendering App...");
  root.render(<App />);
} else {
  console.error("Root element not found!");
}
