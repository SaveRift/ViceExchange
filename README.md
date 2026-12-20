# ViceExchange

Build a phone app, improve a ViceNet storefront or help a player find the right tool for their story save.

[Try the playground](#run-the-playground) · [Build an app](Docs/manifest.md) · [Permissions](Docs/permissions.md) · [Section index](Docs/sections.md) · [Use MCP](Docs/mcp.md) · [Contribute](CONTRIBUTING.md) · [Safety](SECURITY.md)

![Road Trip in the local ViceExchange playground showing story completion, vehicle count and two actions](Docs/playground.png)

## Run the playground

Use Node.js 22.12 or later. The project has no package dependencies. Run these commands in the project directory.

```sh
node --test
npm run demo
```

Open [the local playground](http://127.0.0.1:4175/Demo/). Try changing `"coast"` to `"sunset"`, add `"funds"` to the metrics, then choose **Refuel all vehicles**. Review the request, stage it, and remove it again. The example uses sample values. You can work offline without a console or an account.

Prefer a terminal? Run `node tools/preview.mjs vice.app.json`. To make an assistant check your work, connect the [local MCP server](Docs/mcp.md).

## Install a community app

1. Copy [Road Trip](Demo/road-trip/vice.app.json) into the root of your own public GitHub repository as `vice.app.json`. Give it a distinctive name and address.
2. In Vice Exchange, open **Settings → Developer Mode**. Enter `owner/repository` and select **Inspect app**.
3. Check the source, revision, requested fields and actions. Choose **Apps**, **Websites** or **Both** under **Show in**. Keep the detected icon or select one. Confirm the address and choose **Install on this device**.
4. Open **Settings → Developer Mode → App load order** to change permissions and drag preferred apps to the top. Shared edits go to the first permitted app.
5. Open **All apps** and look in the app grid or under **Websites**. Search by name or address. An available action opens a review. Choosing **Stage change** adds it to **Your changes**. Sending remains a separate player action.

The copy on your device stays at the inspected revision. Remove and reinstall it to review an update. Turning off Developer Mode hides installed apps. See [permissions and troubleshooting](Docs/manifest.md).

## Explore the directory

| Folder | What you can work on |
| --- | --- |
| [Apps](Apps/) | Garage, FaceSwap, Health, Map, Mods, Progress, Trophies, Repairs and Guide |
| [Websites](Websites/) | Port Leonida Exchange, Lock & Stock, Night Deposit, Sahara Supplies and After Hours |
| [Demo](Demo/) | A working example and browser playground |
| [Docs](Docs/) | App format, contribution map and MCP setup |
| [sdk](sdk/) | The manifest validator, theme names, icon names and capabilities |
| [tools](tools/) | Local preview server, terminal preview and MCP server |

There are two ways to contribute. A standalone app uses a small JSON file that players inspect and install. Work on built-in apps goes through a reviewed pull request. The [directory guide](Docs/catalog.md) explains where to change a search result, a panel or a guide entry.

## Support

Vice Exchange is free to use and maintained by one person. You can [leave a tip on Ko-fi](https://ko-fi.com/grandiose) or [follow development on GitHub](https://github.com/ggrande).

Thanks to [Save Garage](https://github.com/NotHGM/save-garage), [Twist It](https://github.com/Joshhooger/twist-it-gta) and [GarlicSaves](https://garlicsaves.com/) for their work in the save-editing community.

Unofficial fan project. Vice Exchange is independent of Rockstar Games, Take-Two Interactive, Sony and Microsoft. All trademarks belong to their respective owners.
