console.log("🚀 Main.tsx script started");

import { createRoot } from "react-dom/client";
console.log("✅ React imports loaded");

import App from "./App";
console.log("✅ App component imported");

import "./index.css";
console.log("✅ CSS imported");

import "./lib/i18n";
console.log("✅ i18n imported");

console.log("🔍 Looking for root element...");
const rootElement = document.getElementById("root");
console.log("Root element found:", !!rootElement, rootElement);

if (rootElement) {
  console.log("🎯 Creating React root...");
  const root = createRoot(rootElement);
  console.log("🎨 Rendering App component...");
  root.render(<App />);
  console.log("✨ App rendered successfully");
} else {
  console.error("❌ Root element not found!");
  document.body.innerHTML = '<div style="color: red; padding: 20px;">ERROR: Root element not found!</div>';
}
