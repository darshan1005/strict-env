<!-- Example Vue 3 Component using strict-env -->

<template>
  <div class="container">
    <h1>🚀 {{ env.VITE_PUBLIC_APP_NAME }}</h1>

    <div class="info-box">
      <h2>Environment Info</h2>
      <ul>
        <li>
          <strong>API URL:</strong> {{ env.VITE_PUBLIC_API_URL }}
        </li>
        <li>
          <strong>App Name:</strong> {{ env.VITE_PUBLIC_APP_NAME }}
        </li>
        <li>
          <strong>Debug Mode:</strong>
          {{ env.VITE_PUBLIC_DEBUG ? "✅ Enabled" : "❌ Disabled" }}
        </li>
      </ul>
    </div>

    <p class="footer">
      All values are validated with strict-env and typed safely 🎯
    </p>
  </div>
</template>

<script setup lang="ts">
import { env } from "./env";
</script>

<style scoped>
.container {
  padding: 2rem;
}

.info-box {
  background: #f0f0f0;
  padding: 1rem;
  border-radius: 8px;
}

.footer {
  margin-top: 2rem;
  color: #666;
  font-size: 0.9em;
}
</style>
