const express = require("express");
const Redis = require("ioredis");
const app = express();

const redis = new Redis({ host: process.env.REDIS_HOST || "redis", port: 6379 });

app.get("/api/node", (req, res) => res.send("Hello from Node.js API 🟩"));

app.get("/api/cache", async (req, res) => {
  await redis.set("nodeKey", "Cached via Node + Redis");
  const value = await redis.get("nodeKey");
  res.send(value);
});

app.listen(4000, () => console.log("✅ Node API running on port 4000"));
