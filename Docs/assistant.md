# ChatVPT · Vice personal assistant

**Current release**  ·  Turn it on under Settings → ChatVPT (Beta). The editor keeps the switch on this device. The bubble can suggest and open installed destinations, with @ completion for app names and ViceNet addresses. Its working conversation lasts for this editing session. The browser has no model key or remote chat endpoint. [The offline MCP planner](mcp.md#plan-a-chatvpt-request-offline) supports development with sample permissions.

## A proposed first live interaction

> **Player**  @Garage fill everything up and @Health get me ready for a fight.
>
> **ChatVPT**  I can refuel the fleet and restore your health. Want armour too?
>
> **Player**  Yes.
>
> **ChatVPT**  Three changes ready for review. Your jacket and the vest share a slot. Have a look before we ruin a perfectly good outfit.

The host shows a review sheet with the actual before and after values, character, affected vehicles, app and any conflicts. **Stage selected** enters the ordinary draft. A separate confirmation handles a risky change. The player can remove any line or cancel. App launch, staging, and sending are separate decisions. The helper never sends, converts, deletes, signs in or authorizes a transfer.

## Request path for a connected pilot

1. **Resolve on device.** Match @mentions to current installations, using a stable ID and version. Infer the foreground app if the request is ambiguous. For “that car”, show the selected model explicitly. Ask which character or vehicle when the selection is unclear. Use the device’s current catalog, role, load order, app grants and edit eligibility. Exclude disabled and age-gated routes from suggestions unless their existing requirements are satisfied.
2. **Offer a bounded menu.** Extract the read-only catalog function behind `plan_assistant` into a shared versioned module. Run that module in the ViceExchange service and the local MCP. Never proxy arbitrary MCP servers, app repository URLs or scripts. Send only relevant tools to the model. The local stdio MCP belongs to developers. Production should use an allowlisted broker with the same schema. See [function calling](https://developers.openai.com/api/docs/guides/function-calling) and [MCP](https://developers.openai.com/api/docs/guides/tools-connectors-mcp).
3. **Plan via the server.** Use a separate, explicitly enabled, same-origin authenticated endpoint with request-size and rate limits. Keep the OpenAI key in a server secret. Use the Responses API with `store: false` and strict schemas. Give the model a short prompt, selected chat turns and opaque choice IDs. Keep raw saves, binary fields, ZIPs, accounts, tokens, device IDs, bridge receipts, screenshots and untrusted manifest descriptions out. Show what will leave the device before activation. Do not log messages or tool payloads by default.
4. **Accept proposals only.** The host offers choices such as `garage.refuelFleet` with a short-lived token tied to the signed-in owner, platform, save digest, capability, target, grant, version and draft revision. Model output is one of `ask`, `open` or `propose`, plus text and an array of offered tokens. Enforce the enum and maximum plan length server-side. No field paths, URLs, executable strings, arbitrary values or edits in model text. For future amounts and colors, validate typed values in the same app that owns the editor control.
5. **Check on approval.** Recompute current eligibility and load order. Reject stale, duplicate, unavailable or revoked choices. Open the normal app for anything that needs explicit input. Show related edits together, let the user choose the winner for a collision, and require the normal second warning for risky operations. Apply the reviewed group through the same host staging functions as individual taps, then refresh the draft summary. On any failed recheck stop and rebuild the proposal. Keep any existing staged work.
6. **Stay useful offline.** A timeout, service error, rejected response or missing permission leaves the draft alone. Offer the same local app shortcuts. Dismissal, suggestions and jokes cost zero API calls.

## Which apps can do what?

| Request | Current offline planning evidence | Connected pilot |
| --- | --- | --- |
| @Garage and @Mods refuel | Same `vehicles.records.fuel` scope | Ask once. Check for pending vehicle placement or paint work. |
| @Health and @Supplies fit armour | Same armour scope | Deduplicate. Warn about wardrobe overlap and check the actor. |
| @Map clear fog | Existing mapped-area action | Require risk review. Opening Map or teleporting is separate. |
| @FaceSwap Mandy and @Wardrobe | Preview routes, no SDK swap operation | Preview first. Rebuild the wardrobe and hair suggestions for the new model. |
| @Finances, individual vehicles or custom weapons | Directory and guide only for many operations | Navigate until the owner app has a typed adapter and conformance tests. |
| A sideloaded app | Its installed declaration is data | Only the existing exact permissions may be offered. A mention never grants permission. |

Start with the five SDK actions for health, armour, refuel, fog and relationship. Their availability is save-specific. Keep all others navigational until their adapters pass parity checks.

## Voice and budget

Use a short, dry Leonida concierge voice. One question at a time. Joke about the situation, never the player’s identity. An occasional fictional Sahara pitch or Buffalo ad belongs to the local flavor layer. Never invent a catalog item, compatibility, amount, successful save or real-world statistic. Keep errors, account controls, approvals and transfer status literal and free of ads. Give the player an immediate way to hide the helper or turn it off.

Start evaluation with [GPT-5 nano](https://developers.openai.com/api/docs/models/gpt-5-nano) at $0.05 per million standard input tokens and $0.40 per million output tokens. For 1,000 uncached input and 200 total billable output tokens, one request estimates to $0.00013, or $1.30 per 10,000 requests. Measure actual usage including reasoning and retries. Recheck current pricing and tool support at rollout, use a server spend cap and choose the lowest measured cost per correct plan. No paid requests are enabled by the preview.

## Promotion checks

Test wrong-profile, stale-save and revoked-app cases, conflicting scopes, malicious app metadata, unsupported actions, offline fallback and replayed approval. Compare accepted draft results to equivalent manual edits. Require zero unintended staging and zero unauthorized sends before widening access. Give the remote planner its own kill switch independent of the local beta.
