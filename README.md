<h1 align="center">
  <a href="https://saverift.com/vice2">
    <picture>
      <source media="(max-width: 600px)" srcset="Docs/images/cover-mobile.jpg">
      <img src="Docs/images/cover.jpg" width="100%" alt="ViceExchange by SaveRift — GTA VI story save editor on desktop and mobile">
    </picture>
  </a>
</h1>

<p align="center">
  <a href="https://saverift.com/vice2"><img src="Demo/ve.png" width="24" height="24" align="middle" alt="">&nbsp;<b>Open&nbsp;ViceExchange</b></a> &nbsp;·&nbsp;
  <a href="Docs/tour.md">Screen&nbsp;tour</a> &nbsp;·&nbsp;
  <a href="#install-an-app">Install&nbsp;an&nbsp;app</a> &nbsp;·&nbsp;
  <a href="#run-the-playground">Build&nbsp;an&nbsp;app</a> &nbsp;·&nbsp;
  <a href="Docs/mcp.md">MCP</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

**ViceExchange** is a free, browser-based editor for **GTA VI story saves** on **PS5** and **Xbox Series X|S**. Open a save and you’ll land on a desktop or a phone set in Leonida. Your chapter, story progress and balances are right there on the home screen.

Want a new ride? Find it on **Port Leonida Exchange**, choose a spot in **Garage**, then pick your paint and plate. You can change your bank balance in **Night Deposit** on the same visit. Review everything together in **Your changes** before sending it back to your console.

<p align="center">
  <a href="Docs/images/desktop-garage.jpg"><img src="Docs/images/desktop-garage.jpg" width="76%" alt="Desktop Garage showing vehicle slots, an Obey 8F Drafter and service options"></a>
  <a href="Docs/images/phone-internet.jpg"><img src="Docs/images/phone-internet.jpg" width="22%" alt="ViceNet on a phone with a search field and local websites"></a>
</p>
<p align="center">
  <sub>Garage on desktop &nbsp;·&nbsp; ViceNet on mobile &nbsp;·&nbsp; Sample saves</sub><br>
  <a href="Docs/tour.md"><b>See all 12 screenshots →</b></a>
</p>

## Open a story save

| Platform | Getting started |
| --- | --- |
| **Xbox Series X\|S** | Choose **Xbox**, sign in with Microsoft and select a cloud save. Close the game, including Quick Resume, and let cloud sync finish before sending. |
| **PlayStation 5** | Choose **PlayStation** and connect SaveRift Bridge on a Windows PC on the same network as your PS5. On a phone, follow the PC handoff. Use **Previous saves** for a stored copy or **Load from PS5** for a fresh one. |

Keep an original backup. Check the destination slot before confirming a transfer. Available edits depend on the save you open.

## Install an app

A community app is a small [JSON file](Demo/road-trip/vice.app.json). It tells ViceExchange which values to display and which edits to offer. You choose what it can do.

1. Open **Settings → Developer Mode**. Enter the app’s public GitHub repository as `owner/repository` and choose **Inspect app**.
2. Review the revision and permissions. Choose an icon, a `.vice` address and where it appears under **Show in**.
3. Choose **Install on this device**. Find it in **All apps** or search for its address in **ViceNet**.
4. Review the action and select **Stage change**. You can remove it from **Your changes** before sending.

If two apps can refuel your vehicles, drag your preferred one higher in **App load order**. The other app keeps its unrelated permissions. [How permissions and conflicts work →](Docs/permissions.md)

Installed apps stay on the revision you inspected. To update one, remove it and inspect the repository again.

## Run the playground

Build your first app with **Road Trip**. The playground uses sample data and works offline with **Node.js 22.12+**. No dependencies, sign-in or console required.

Start the playground from the repository root.

```sh
npm run demo
```

Open [the playground](http://127.0.0.1:4175/Demo/). Change `"coast"` to `"sunset"` and add `"funds"` to `metrics`. Choose **Refuel all vehicles → Stage action**, then select **Staged · Remove** to undo it.

[![Road Trip in the playground. Edit the JSON on the left and try the resulting app on the right.](Docs/playground.png)](Docs/manifest.md)

To share your app, copy [`vice.app.json`](Demo/road-trip/vice.app.json) to the root of a public repository. Give it a unique name and address. Set `listing` to `app`, `website` or `both`. [Read the manifest guide →](Docs/manifest.md)

## Work on ViceExchange

| I want to… | Start here |
| --- | --- |
| Improve Garage, FaceSwap, Health or Map | [Apps](Apps/) · [Directory guide](Docs/catalog.md) |
| Work on Port Leonida Exchange, Lock & Stock or Sahara Supplies | [Websites](Websites/) · [Shared shortcuts](Websites/shortcuts.mjs) |
| Check what a community app can request | [SDK](sdk/) · [Permissions](Docs/permissions.md) · [Save section index](Docs/sections.md) |
| Connect an assistant to the local tools | [MCP setup](Docs/mcp.md) · [ChatVPT planning](Docs/mcp.md#plan-a-chatvpt-request-offline) |

The local **Model Context Protocol** server can validate a manifest, preview an app and compare the permissions two apps request. Try asking it *“Which actions do these two apps share, and which one gets priority?”* It works with the manifests you supply and has no access to a player’s saves.

Before opening a [pull request](CONTRIBUTING.md), check your changes from the repository root.

```sh
node tools/preview.mjs vice.app.json
node --test
```

## Support and credits

ViceExchange is free and maintained by one person. [Support development on Ko-fi](https://ko-fi.com/grandiose) · [Follow the developer](https://github.com/ggrande) · [Report a security concern privately](SECURITY.md)

Thanks to [Save Garage](https://github.com/NotHGM/save-garage), [Twist It](https://github.com/Joshhooger/twist-it-gta) and [GarlicSaves](https://garlicsaves.com/).

<sub>Unofficial fan project. ViceExchange is independent of Rockstar Games, Take-Two Interactive, Sony and Microsoft. All trademarks belong to their respective owners.</sub>
