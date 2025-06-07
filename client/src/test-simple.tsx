// Simple test component to isolate the rendering issue
console.log("🧪 Test component loading...");

import { createRoot } from "react-dom/client";

console.log("🧪 Creating simple test component...");

function SimpleTest() {
  console.log("🧪 SimpleTest component rendering");
  return (
    <div style={{
      background: 'linear-gradient(to bottom, #7f1d1d, #000000)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1>🔥 React Test Working!</h1>
        <p>Basic React rendering is functional</p>
        <button 
          onClick={() => console.log("Button clicked!")}
          style={{
            background: '#dc2626',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Test Button
        </button>
      </div>
    </div>
  );
}

console.log("🧪 Looking for root element...");
const rootElement = document.getElementById("root");
console.log("🧪 Root found:", !!rootElement);

if (rootElement) {
  console.log("🧪 Creating React root...");
  const root = createRoot(rootElement);
  console.log("🧪 Rendering SimpleTest...");
  root.render(<SimpleTest />);
  console.log("🧪 SimpleTest rendered");
} else {
  console.error("🧪 No root element found");
}