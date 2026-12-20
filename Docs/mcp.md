# Local Vice app authoring with MCP

Use Node.js 22.12 or later. Configure your MCP client to launch `node` with the absolute path to `tools/mcp.mjs` as its only argument. Clients that use an `mcpServers` configuration can adapt this example.

```json
{
  "mcpServers": {
    "vice-apps": {
      "command": "node",
      "args": ["/absolute/path/to/ViceExchange/tools/mcp.mjs"]
    }
  }
}
```

On Windows, forward slashes work in a JSON path such as `C:/Projects/ViceExchange/tools/mcp.mjs`. Launch Node directly so package manager banners stay off the protocol stream. No package installation, account or API key is needed.

## Try the tools

1. Call `list_capabilities` with `{}` to see available action and metric keys with their labels, plus icons and themes.
2. Call `preview_app` with `{}` to see the bundled [Road Trip example](../Demo/road-trip/vice.app.json). The preview describes the fields and buttons in text.
3. Call `validate_app` with the following arguments. Then pass the same arguments to `preview_app` to see your own design.

```json
{
  "manifest": {
    "schema": 1,
    "id": "pit-stop.vice",
    "name": "Pit Stop",
    "icon": "car",
    "theme": "coast",
    "description": "Check vehicle count and plan a fuel stop.",
    "metrics": ["vehicles"],
    "actions": ["refuelVehicles"]
  }
}
```

4. Call `list_sections` with `{}` for the [section index](sections.md), exact supported operations, risk prompts and related scopes.
5. Call `check_conflicts` with a `manifests` array of one to twelve distinct public manifests. It returns the suggested order, shared requests and built-in apps that use the same fields. One can be the [Roadside example](permissions.md), the other the [Road Trip example](../Demo/road-trip/vice.app.json). They share vehicle fuel access.

The validation and preview tools check the manifest with the [public SDK](../sdk/manifest.mjs). A successful check confirms the local format and supported labels. It does not reserve the address, install the app or establish eligibility for any action in a particular save.

## Input and privacy

Pass a public manifest object directly. Keep credentials, personal details, account data and saves out of tool arguments. The server has no network calls, file picker, write commands, script execution or console integration. It loads only its bundled modules, package metadata and example. Your MCP client can retain or transmit messages according to its own settings.

## Protocol and tests

The server uses [MCP stdio framing](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio) with one UTF-8 JSON-RPC message per line. It supports [per-request metadata and discovery](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) for 2026-07-28 and the [initialize handshake](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) for 2025-11-25, 2025-06-18, 2025-03-26 and 2024-11-05. Tool input schemas use JSON Schema 2020-12. The server caps each request line at 64 KiB including the protocol envelope and exits when stdin closes.

Run `node --test tests/mcp.test.mjs` from the repository root to exercise the server through its standard streams.
