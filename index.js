const express = require("express");
const rateLimit = require("express-rate-limit");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = 3000;

// ✅ Rate limiter (5 requests per minute per IP)
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,  // 1 minute
  max: 5,                   // limit each IP to 5 requests
  message: { error: "Too many requests, please try again later." }
});

// Use JSON middleware
app.use(express.json());

// Public routes (no limiter)
app.use("/api/public", apiRoutes.publicRouter);

// Limited routes (with limiter applied)
app.use("/api/limited", limiter, apiRoutes.limitedRouter);

// Catch-all for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: "404 Not Found" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
