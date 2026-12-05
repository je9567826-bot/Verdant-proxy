import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import express from "express";
import { createBareServer } from "@tomphttp/bare-server-node";
import { uvPath } from "@titaniumnetwork-dev/ultraviolet";

const publicDir = join(fileURLToPath(import.meta.url), "..", "public");
const bare = createBareServer("/bare/");
const app = express();

app.use(express.static(publicDir));
app.use("/uv/", express.static(uvPath));

app.get("/api/online", (_req, res) => res.json({ n: 200 + Math.floor(Math.random() * 120) }));

const server = createServer();
server.on("request", (req, res) => (bare.shouldRoute(req) ? bare.routeRequest(req, res) : app(req, res)));
server.on("upgrade", (req, socket, head) =>
  bare.shouldRoute(req) ? bare.routeUpgrade(req, socket, head) : socket.end());

const port = process.env.PORT || 8080;
server.listen(port, () => console.log(`Running on http://localhost:${port}`));
