console.log("Main.tsx executing - timestamp:", Date.now());

import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

console.log("Imports completed");

const rootElement = document.getElementById("root");
console.log("Root element:", rootElement);

if (rootElement) {
  console.log("Creating React root...");
  const root = createRoot(rootElement);
  root.render(<App />);
  console.log("App rendered");
} else {
  console.error("No root element");
}
