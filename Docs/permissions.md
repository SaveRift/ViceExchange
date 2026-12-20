# Save permissions and load order

A player can install two different roadside assistance apps. Both might refuel vehicles. One might also refill armour. Load order decides which app can offer the shared fuel action. The app with the armour action keeps it independently. No install, reorder or grant runs an edit.

## Declare the minimum access

```json
{
  "schema": 2,
  "id": "roadside.vice",
  "name": "Roadside",
  "description": "Count vehicles and request a fill-up.",
  "icon": "car",
  "theme": "coast",
  "metrics": ["vehicles"],
  "actions": ["refuelVehicles"],
  "scopes": ["vehicles.records.fuel"],
  "priority": 20
}
```

The [validator](../sdk/manifest.mjs) accepts the original eight v1 fields for existing apps. Either version may declare a [directory listing](manifest.md). Choosing a website or an icon changes only its presentation. Version 2 adds both `scopes` and `priority`. Use one distinct scope per requested action and an integer priority of 0–100. A display-only app has empty actions and scopes. The host derives v1 scopes from the same operation table and assigns priority 0. Metrics are displayed by Vice. App code never receives the values.

| Action | Required scope | Native target | Additional review |
| --- | --- | --- | --- |
| health | player.vitals.health | Code 10 · current health | Standard review |
| armour | appearance.equipment.armour | Code 37 · worn armour parts | Vest and clothing fit |
| refuelVehicles | vehicles.records.fuel | Code 16 · eligible vehicle fuel | Review combinations with a vehicle change |
| mapReveal | world.fog.areas | Code 1 · eligible fog areas | Exploration progress |
| relationship | player.partner.relationship | Code 30 · relationship score | Story interactions |

The dotted hierarchy is for overlap checks. A request for `appearance`, a wildcard, a numeric block, a custom value or a field path fails validation. Only approved leaf operations can be requested. See the [native section directory](sections.md) and its [machine-readable index](../sdk/sections.json). A field in that directory carries no access by itself.

## Resolve overlaps

1. Inspect the app. The player can disable individual edits during installation and later under **Settings → Developer Mode → App load order → Permissions**.
2. Higher developer priority comes first. Equal priorities retain installation order. The player can drag a handle or move an app with the arrows. This switches to manual order. New apps append until the player chooses **Use developer priorities**. The order, grants and inspected revision stay in that browser and profile.
3. The first enabled app with the relevant permission gets that action. The lower app shows the preferred app’s name. A denied permission gives the next eligible app a turn. This rule never disables the built-in editor or its safety checks.
4. Once staged, the native change is shared. Reordering, revoking a grant or uninstalling the requesting app leaves that change intact. Remove it explicitly in **Your changes**. An existing native setting cannot be staged twice. No sideloaded operation accepts arbitrary competing values.
5. Vice checks eligibility again against the open manual save at confirmation. Additional review is controlled by the host. The final review and transfer remain separate.

## Check for side effects

Run `node tools/preview.mjs vice.app.json` for a single manifest or use [check_conflicts](mcp.md) for several. The offline check assumes initial grants and default priorities. It reports shared scopes even though the two apps have different addresses. Only a player’s installed list establishes local order.

Contributors to built-in apps can also use the [dependency rules](../sdk/scopes.mjs) directly.

```js
import {impact} from './sdk/scopes.mjs';

const preview = {scope:'appearance.model', actor:'Lucia'};
const outfit = {scope:'appearance.wardrobe', actor:'Lucia', slot:2};
console.log(impact(preview, outfit)); // related, check fit
console.log(impact(preview, {...outfit, actor:'Jason'})); // null
```

Exact targets and parent paths overlap. Separate actors or distinct slots of the same kind are independent. Changing a model can affect every outfit for that actor. Related edits prompt review without silently dropping either choice. In linked saves a FaceSwap remains a fitting preview. No custom app has model swap, wardrobe, position, raw save, account, send or export access.

A newly discovered field starts as documentation. To propose a new operation, identify every touched target and dependent field, affected character or record, evidence for stability, supported platforms, review wording, refusal conditions and tests proving other records remain intact. A warning alone cannot make an unsafe write eligible.
