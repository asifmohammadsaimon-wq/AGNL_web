# figma-mcp-go setup (Agrigate website)

Connects Cursor to Figma via [figma-mcp-go](https://github.com/vkhanhqui/figma-mcp-go) — no Figma API token, no rate limits.

## 1. Cursor MCP (already configured)

Project config: `.cursor/mcp.json`

Uses the full Homebrew path to `npx` because Cursor’s MCP process often has a minimal `PATH` (`spawn npx ENOENT`).

After editing, restart MCP in Cursor:

1. Open **Cursor Settings → MCP**
2. Confirm **figma-mcp-go** appears and is enabled
3. If needed, click **Refresh** or restart Cursor

## 2. Figma Desktop plugin (required)

The MCP server talks to Figma through a plugin bridge. **Figma Desktop** is required (browser alone is not enough).

1. Open **Figma Desktop**
2. **Plugins → Development → Import plugin from manifest…**
3. Select this file:

   `tools/figma-mcp-go/plugin/manifest.json`

4. Open your design file
5. Run the plugin: **Plugins → Development → figma-mcp-go** (or the imported plugin name)
6. Leave the plugin open while using MCP tools in Cursor

## 3. Verify connection

In Cursor chat, ask something like:

> Use figma-mcp-go to get_metadata from the current Figma file.

If the plugin is running, you should get file name, pages, and current page.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| MCP server not listed | Restart Cursor; check `.cursor/mcp.json` syntax |
| Tools fail / timeout | Run the Figma plugin in Desktop and keep it open |
| `npx` errors | Ensure Node.js/npm installed (`node -v`, `npx -v`) |
| Want global MCP (all projects) | Copy the `figma-mcp-go` block to `~/.cursor/mcp.json` |

## Optional: build from Go source

Default setup uses the prebuilt binary via `npx`. To build locally:

```bash
brew install go   # if Go is not installed
git clone https://github.com/vkhanhqui/figma-mcp-go.git
cd figma-mcp-go
make build
```

Then point `.cursor/mcp.json` at the binary instead of `npx`.
