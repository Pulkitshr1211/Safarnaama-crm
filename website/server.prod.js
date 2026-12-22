const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

// Proxy all /api calls to the backend service
app.use(
  "/api",
  createProxyMiddleware({
    target: API_URL,
    changeOrigin: true,
    proxyTimeout: 120000,
    timeout: 120000,
  })
);

// Serve the React production build
app.use(express.static(path.join(__dirname, "build")));

// SPA fallback — always return index.html for non-API routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Website server running on port ${PORT}`);
  console.log(`Proxying /api to ${API_URL}`);
});
