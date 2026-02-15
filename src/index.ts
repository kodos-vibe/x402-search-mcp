#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
const SEARCH_URL = "https://search.reversesandbox.com/web/search";

function getPrivateKey(): string {
  const key = process.env.X402_PRIVATE_KEY;
  if (!key) {
    throw new Error(
      "X402_PRIVATE_KEY environment variable required. " +
      "Set it to your EVM private key (hex, with 0x prefix)."
    );
  }
  return key;
}

async function x402Search(query: string, count: number = 10): Promise<any> {
  const { wrapFetchWithPayment, createSigner } = await import("x402-fetch");
  const signer = await createSigner("eip155:8453", getPrivateKey());
  const x402Fetch = wrapFetchWithPayment(fetch, signer);

  const url = new URL(SEARCH_URL);
  url.searchParams.set("q", query);
  url.searchParams.set("count", String(count));

  const response = await x402Fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Search failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Create MCP server
const server = new McpServer({
  name: "x402-private-search",
  version: "1.0.0",
});

// Register the search tool
server.tool(
  "web_search",
  "Private web search — zero logging, no tracking, no human signup required. " +
  "Costs $0.002 USDC per query on Base. Returns titles, URLs, and snippets.",
  {
    query: z.string().describe("Search query string"),
    count: z.number().min(1).max(20).default(10).describe("Number of results (1-20, default 10)"),
  },
  async ({ query, count }) => {
    try {
      const data = await x402Search(query, count);

      const results = data.web?.results || [];
      const formatted = results
        .map((r: any, i: number) =>
          `${i + 1}. **${r.title}**\n   ${r.url}\n   ${r.content || ""}`
        )
        .join("\n\n");

      return {
        content: [
          {
            type: "text" as const,
            text: `Found ${results.length} results for "${query}":\n\n${formatted}`,
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: `Search error: ${error.message}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
