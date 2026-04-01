/**
 * Example React Component using strict-env
 */

import { env } from "./env";

export default function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>🚀 {env.VITE_PUBLIC_APP_NAME}</h1>

      <div style={{ background: "#f0f0f0", padding: "1rem", borderRadius: "8px" }}>
        <h2>Environment Info</h2>
        <ul>
          <li>
            <strong>API URL:</strong> {env.VITE_PUBLIC_API_URL}
          </li>
          <li>
            <strong>App Name:</strong> {env.VITE_PUBLIC_APP_NAME}
          </li>
          <li>
            <strong>Debug Mode:</strong>{" "}
            {env.VITE_PUBLIC_DEBUG ? "✅ Enabled" : "❌ Disabled"}
          </li>
        </ul>
      </div>

      <p style={{ marginTop: "2rem", color: "#666", fontSize: "0.9em" }}>
        All values are validated with strict-env and typed safely 🎯
      </p>
    </div>
  );
}
