# Build a Vice app

For the new v2 format, see [Save permissions and load order](permissions.md). The following v1 example remains supported.

A community app is one UTF-8 file named `vice.app.json` at the root of the default branch of a public GitHub repository. Keep the whole file, including whitespace, within 16 KiB.

```json
{
  "schema": 1,
  "id": "first-aid.vice",
  "name": "First Aid",
  "icon": "heart",
  "theme": "sunset",
  "description": "Check your chapter, restore health or refill armour before the next mission.",
  "metrics": ["chapter"],
  "actions": ["health", "armour"]
}
```

Paste this into the [playground](../README.md#run-the-playground) to try a different app. The [SDK](../sdk/manifest.mjs) checks eight required fields in v1. Both versions accept the optional `listing` field.

| Field | Accepted values |
| --- | --- |
| `schema` | Number `1` |
| `id` | 3–32 lowercase ASCII letters, digits or interior hyphens, then `.vice`. Choose an unused address. The installer checks built-in names and addresses too. |
| `name` | Plain text up to 32 UTF-16 code units |
| `description` | Plain text up to 160 UTF-16 code units |
| `icon` | `car`, `heart`, `map`, `tools`, `bolt`, `globe`, `gauge`, `star` |
| `listing` | Optional. `app` appears in the icon grid, `website` in the website directory, and `both` in both places. Defaults to `app`. |
| `theme` | `coast`, `sunset`, `midnight` |
| `metrics` | A list of unique labels from `chapter`, `progress`, `vehicles`, `funds` |
| `actions` | A list of unique requests from the table below |

For a site, Vice puts the name and the smaller `.vice` address on one line, with the description below. Keep the description to a short, useful sentence. Both entry points open the same installed revision and use the same permissions. Change **Show in** during inspection or later under **Settings → Developer Mode → App load order → Listing & permissions**. The local choice never changes the GitHub repository. Site addresses only navigate inside ViceNet.

Trim surrounding whitespace. Keep URLs, markup and control characters out of text. Unknown fields are rejected. One list can be empty. Include at least one metric or action. The order in each list is the display order.

| Request | What the player can stage |
| --- | --- |
| `health` | Restore health |
| `armour` | Refill armour |
| `refuelVehicles` | Refuel eligible vehicles |
| `mapReveal` | Clear supported fog of war |
| `relationship` | Maximize the relationship score |

Use the smallest set your app needs. Vice draws all labels, values and controls. The manifest cannot read values back, pick a destination, supply arguments, run code or send a save. The active editor determines whether a request is available.

## When something goes wrong

- **Repository unavailable**. Check the owner and repository spelling. Use a public repository and the exact lowercase filename. A renamed repository can redirect. Enter its current name. GitHub may also rate limit anonymous reads.
- **Name already used**. Change a conflicting name in the source. You can change the proposed address during inspection.
- **No room**. A device profile holds up to 12 community apps. Remove one in Settings.
- **Missing after a switch**. Check Developer Mode in the same browser profile and account. Installation stays on the device. Clearing site data removes these copies.
- **Unavailable action**. Open a compatible manual save, finish any ongoing review and check the original tool. A staged change can be removed from the tray.
- **I updated my repository**. After reviewing the new revision, remove the installed copy and inspect the repository again. The installer never follows later commits automatically.
