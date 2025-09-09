const express = require("express");

// Public router (no rate limit)
const publicRouter = express.Router();
publicRouter.get("/", (req, res) => {
  res.json({ message: "This is a public endpoint!" });
});

// Limited router (with rate limiter applied in index.js)
const limitedRouter = express.Router();
limitedRouter.get("/", (req, res) => {
  res.json({ message: "You have access to this limited endpoint!" });
});

module.exports = { publicRouter, limitedRouter };
