<p align="center">
  <a href="https://saverift.com/vice2"><picture>
    <source media="(max-width: 680px) and (prefers-color-scheme: light) and (prefers-reduced-motion: no-preference)" srcset="Docs/images/mast-mobile-light.svg">
    <source media="(max-width: 680px) and (prefers-color-scheme: light)" srcset="Docs/images/cover-mobile-light.jpg">
    <source media="(max-width: 680px) and (prefers-reduced-motion: no-preference)" srcset="Docs/images/mast-mobile.svg">
    <source media="(max-width: 680px)" srcset="Docs/images/cover-mobile.jpg">
    <source media="(prefers-color-scheme: light) and (prefers-reduced-motion: no-preference)" srcset="Docs/images/mast-light.svg">
    <source media="(prefers-color-scheme: light)" srcset="Docs/images/cover-light.jpg">
    <source media="(prefers-reduced-motion: no-preference)" srcset="Docs/images/mast.svg">
    <img src="Docs/images/cover.jpg" width="100%" alt="ViceExchange by SaveRift on desktop and mobile. Open the editor.">
  </picture></a>
</p>

<p align="center">
  <a href="https://saverift.com/vice2"><picture><source media="(max-width: 680px)" srcset="Docs/images/go-open-mobile.svg"><img width="25%" src="Docs/images/go-open.svg" alt="Open editor"></picture></a><a href="Docs/tour.md"><picture><source media="(max-width: 680px)" srcset="Docs/images/go-tour-mobile.svg"><img width="25%" src="Docs/images/go-tour.svg" alt="Screen tour"></picture></a><a href="#run-the-playground"><picture><source media="(max-width: 680px)" srcset="Docs/images/go-build-mobile.svg"><img width="25%" src="Docs/images/go-build.svg" alt="Build an app"></picture></a><a href="CONTRIBUTING.md"><picture><source media="(max-width: 680px)" srcset="Docs/images/go-contribute-mobile.svg"><img width="25%" src="Docs/images/go-contribute.svg" alt="Contribute"></picture></a>
</p>

**[ViceExchange](https://saverift.com/vice2) is a free GTA VI story save editor for PS5 and Xbox Series X|S.**<br>
Open a save to see your chapter, story progress and funds on a desktop or phone set in Leonida.

## Explore Leonida

<p align="center">
  <a href="Docs/tour.md#choose-a-console"><picture><source media="(max-width: 680px)" width="33%" srcset="Docs/images/tile-lock.svg"><img src="Docs/images/tile-lock.svg" width="16.6%" alt="Lock screen"></picture></a><a href="Docs/tour.md#home-screen"><picture><source media="(max-width: 680px)" width="33%" srcset="Docs/images/tile-home.svg"><img src="Docs/images/tile-home.svg" width="16.6%" alt="Home screen"></picture></a><a href="Docs/tour.md#all-apps"><picture><source media="(max-width: 680px)" width="33%" srcset="Docs/images/tile-net.svg"><img src="Docs/images/tile-net.svg" width="16.6%" alt="All apps"></picture></a><a href="Docs/tour.md#vicenet"><picture><source media="(max-width: 680px)" width="33%" srcset="Docs/images/tile-internet.svg"><img src="Docs/images/tile-internet.svg" width="16.6%" alt="ViceNet"></picture></a><a href="Docs/tour.md#garage"><picture><source media="(max-width: 680px)" width="33%" srcset="Docs/images/tile-garage.svg"><img src="Docs/images/tile-garage.svg" width="16.6%" alt="Garage"></picture></a><a href="Docs/tour.md#night-deposit"><picture><source media="(max-width: 680px)" width="33%" srcset="Docs/images/tile-money.svg"><img src="Docs/images/tile-money.svg" width="16.6%" alt="Finances in Night Deposit"></picture></a>
</p>

<p>
  <a href="Docs/tour.md#garage"><picture>
    <source media="(max-width: 680px)" srcset="Docs/images/garage-mobile.jpg">
    <img width="100%" src="Docs/images/garage.jpg" alt="Garage on desktop and mobile with an Obey 8F Drafter selected in a sample save">
  </picture></a><br>
  <sub>Garage on desktop and mobile · Sample saves · <a href="Docs/tour.md">Tour all six screens</a></sub>
</p>

<p align="center">
  <a href="Docs/radio.md"><picture>
    <source media="(max-width: 680px)" srcset="Docs/images/radio-mobile.svg">
    <img width="100%" src="Docs/images/radio.svg" alt="Repo Radio, daily commit history and app directory counts. How to read the display.">
  </picture></a><br>
  <sub><!-- radio -->9 apps · 5 websites · 7 commits in 28 days · Through 2026-12-21 UTC<!-- /radio --> · <a href="Docs/radio.md">About this chart</a></sub>
</p>

## Open a story save

**Xbox Series X|S**<br>
Choose **Xbox**, sign in with Microsoft and select a cloud save. Close the game, including Quick Resume, and let cloud sync finish before sending.

**PlayStation 5**<br>
Choose **PlayStation** and connect SaveRift Bridge on a Windows PC on the same network as your PS5. On a phone, follow the PC handoff. Use **Previous saves** for a stored copy or **Load from PS5** for a fresh one.

Find a car on **Port Leonida Exchange**, choose a slot in **Garage**, then pick a paint color and plate. Set your balance in **Night Deposit**. Review the whole list in **Your changes** before sending it to your console.

Keep an original backup. Check the destination slot before confirming a transfer. Available edits depend on the save you open.

[Install an app](#install-an-app) · [Run the playground](#run-the-playground) · [Connect an assistant](Docs/mcp.md) · [Contribute](CONTRIBUTING.md)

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
