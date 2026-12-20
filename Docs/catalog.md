# Work on a built-in app

Start with [the directory](../index.mjs). Each JSON entry defines a stable launcher ID, label, accent, description, title, optional ViceNet address, listing, search keywords and guide entries. An address routes inside ViceNet. It is never a network destination.

Tools that players frequently open from home appear as both apps and sites. Port Leonida Exchange and Lock & Stock are storefronts and appear under Websites. They also have Black Market shortcuts. Stable IDs keep saved shortcuts intact. The same distinction is available to [sideloaded programs](manifest.md).

| Player destination | Directory entry | Useful companion |
| --- | --- | --- |
| Garage | [garage](../Apps/garage.json) | [Default slot, paint palette and plate formatting](../Apps/slots.mjs) |
| FaceSwap | [faces](../Apps/faces.json) | [Salon preview](../Websites/salon.mjs) |
| Health | [player](../Apps/player.json) | [Panel filters](../Apps/panels.mjs) |
| Map | [map](../Apps/map.json) | [Panel filters](../Apps/panels.mjs) |
| Mods | [modifications](../Apps/modifications.json) | [Panel filters](../Apps/panels.mjs) |
| Progress | [story](../Apps/story.json) | [Progress rows](../Apps/panels.mjs) |
| Trophies | [trophies](../Apps/trophies.json) | Guide and search |
| Repairs | [repairs](../Apps/repairs.json) | Guide and search |
| Guide | [guide](../Apps/guide.json) | [Directory tests](../tests/catalog.test.mjs) |
| Port Leonida Exchange | [vehicles](../Websites/vehicles.json) | [Garage choices](../Apps/slots.mjs) |
| Lock & Stock | [weapons](../Websites/weapons.json) | [Equipment options by class](../Websites/armory.mjs) |
| Night Deposit | [money](../Websites/money.json) | [Bank check shortcut](../Websites/shortcuts.mjs) |
| Sahara Supplies | [collectibles](../Websites/collectibles.json) | [Inventory shortcuts](../Websites/shortcuts.mjs) |
| After Hours | [outfits](../Websites/outfits.json) | [Salon state and preview](../Websites/salon.mjs) |

## A first change

Suppose a player searches for “gas” and expects to find Garage. Add the term to the garage keywords, check that the guide describes the existing action, and keep its stable ID. Run `node --test`. In your pull request, give the exact search term and the result you expect to open.

Each guide row needs a unique ID, a short title, the player-facing detail, its sources, a destination within the app or null, and one status. **Read-only** means inspection, **Preview** identifies an interactive preview, and **Roadmap** marks a proposed feature. These labels describe the experience. A player’s save and platform decide which edits are possible.

## Review rules

Keep presentation helpers deterministic. Accept a small view of the data and return labels, choices or a preview. Leave account checks, pricing, raw save access, editing and transfer in the host. Changes to JavaScript modules need maintainer review and a separate tested release. Installing a repository only reads its root manifest.
