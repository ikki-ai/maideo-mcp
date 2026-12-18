#!/usr/bin/env node
/**
 * @maideo/mcp — stdio entry. The tools live in server.js (also served over
 * HTTP by maideo-api-gateway at /public/agent/mcp).
 */
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { buildServer } from "./server.js";

const ctx = {
  apiBase: process.env.MAIDEO_API_BASE || "https://api.maideo.fr/public/agent",
  agentName: process.env.MAIDEO_AGENT_NAME || "maideo-mcp-client",
};

// Build once eagerly: `serveStdio` only calls its factory on the first client
// message and swallows construction errors into an opaque -32603, so a bad
// schema would otherwise ship as a server that silently answers nothing.
buildServer(ctx);

// `serveStdio` serves both protocol eras off one factory (initialize handshake
// for installed clients, stateless protocol and `server/discover` for 2026-07-28).
serveStdio(() => buildServer(ctx), {
  onerror: (err) => console.error("[@maideo/mcp] error:", err),
});
console.error("[@maideo/mcp] Server running on stdio");
