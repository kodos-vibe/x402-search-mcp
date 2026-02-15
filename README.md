# x402 Private Search — MCP Server

Private web search for AI agents via [x402](https://www.x402.org/) micropayments. Zero logging, no tracking, no human signup required.

## What it does

Adds a `web_search` tool to any MCP-compatible AI client (Claude Desktop, Cursor, Windsurf, etc.) that performs private web searches at **$0.002 USDC per query** on Base.

- 🛡️ **Truly private** — No logs, no tracking, no search history
- 👤 **No identity** — No API keys, no accounts, no email signup
- 🔍 **Multi-engine** — Results from multiple independent search engines
- 💰 **Pay-per-use** — $0.002 per query, billed on-chain via USDC on Base

## Quick Start

### 1. Install

```bash
npm install -g @x402/private-search-mcp
```

Or use npx (no install):
```bash
npx @x402/private-search-mcp
```

### 2. Get a wallet

You need a Base mainnet wallet with USDC. Generate one:

```bash
node -e "const {generatePrivateKey}=require('viem/accounts');console.log(generatePrivateKey())"
```

Fund it with a small amount of USDC on Base and ETH for gas.

### 3. Configure your MCP client

#### Claude Desktop / Claude Code

Add to your MCP config (`~/.claude/claude_desktop_config.json` or MCP settings):

```json
{
  "mcpServers": {
    "x402-search": {
      "command": "npx",
      "args": ["@x402/private-search-mcp"],
      "env": {
        "X402_PRIVATE_KEY": "0xYOUR_PRIVATE_KEY_HERE"
      }
    }
  }
}
```

#### Cursor

Add to `.cursor/mcp.json` in your project:

```json
{
  "mcpServers": {
    "x402-search": {
      "command": "npx",
      "args": ["@x402/private-search-mcp"],
      "env": {
        "X402_PRIVATE_KEY": "0xYOUR_PRIVATE_KEY_HERE"
      }
    }
  }
}
```

### 4. Use it

Once configured, your AI assistant can search the web privately:

> "Search for the latest developments in x402 payment protocol"

Each query costs $0.002 USDC — about 500 searches per dollar.

## How it works

1. Your AI calls the `web_search` tool
2. The MCP server sends a request to the search API
3. The API responds with HTTP 402 + payment requirements
4. The server automatically signs a $0.002 USDC payment with your wallet
5. The API verifies payment on-chain and returns search results
6. Payment only settles after successful response — you're never charged for errors

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `X402_PRIVATE_KEY` | Yes | EVM private key (hex, with 0x prefix) |

## Pricing

- **$0.002 per query** (2000 queries per dollar)
- USDC on Base mainnet
- No charge on empty results or errors
- No subscriptions, no tiers, no minimums

## Links

- **Search API**: https://search.reversesandbox.com
- **x402 Protocol**: https://www.x402.org
- **Bazaar Listing**: https://x402bazaar.app

## License

MIT
