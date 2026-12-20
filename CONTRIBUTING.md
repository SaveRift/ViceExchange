# Contributing to ViceExchange

## Choose a project

- **Make an independent app.** Copy the [Road Trip example](Demo/road-trip/vice.app.json). Use the [manifest guide](Docs/manifest.md) and [playground](README.md#run-the-playground). Sharing a public repository lets friends install a specific revision without waiting for a catalog release.
- **Improve an existing app.** The [catalog](Docs/catalog.md) maps player names to files. Pick one change, such as improving a guide, a search shortcut or a preview rule. Keep unrelated formatting and generated assets out of the pull request.
- **Suggest a capability.** Start with the player’s goal, minimum fields needed, intended confirmation text and what should happen if the save changes. A new action requires review in the editor as well as an SDK update.

## Before a pull request

1. Run `node --test` on Node.js 22.12 or newer. Include a test for new behavior and one for an unsupported or conflicting input.
2. For visible changes, run `npm run demo` and check a phone width, desktop width, keyboard focus and long labels. Use sample inputs in screenshots.
3. Explain how you reproduced the problem and how you checked the fix. Separate playground results, real editor tests and in-game testing. Mention any generated code or third-party material and its source.
4. Leave personal information, credentials, console identifiers, game files, saves and logs out of commits, issues and pull requests.

## Maintainer review

Keep app IDs stable. Introduce new capability names through an explicit proposal with compatibility tests. Review changes to the SDK, MCP, workflows and browser security separately. A maintainer selects the reviewed revision for release after integration checks. No repository branch updates an installed community app automatically.

For sensitive reports, use the [security guide](SECURITY.md).
