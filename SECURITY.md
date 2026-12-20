# Security and player privacy

[Scope rules](Docs/permissions.md) apply to each requested edit. A priority value cannot authorize a field, remove a pending change or grant transfer access.

Report a concern privately to [admin@saverift.com](mailto:admin@saverift.com). Include the affected version, a short description and reproduction steps using a toy manifest. Please leave private account information, save files, access tokens and screenshots of customer data out of reports.

## What happens on installation

The installer reads the current revision of a public GitHub repository, then reads its root manifest at that exact commit. GitHub receives the normal network information needed for these requests. The player reviews the source, supported display fields and possible actions before installing a local copy. Installed apps do not poll their authors.

A community app is data. The host chooses the renderer, icons, labels and button behavior. The package has no executable code, custom HTML or CSS, web access, raw file access, storage APIs or message channel. No address supplied by an app controls a request. Only the host displays the chosen fields.

The editor checks that the same compatible save is open, that the requested action was declared and available, and that review is in a usable state. The player confirms staging and can remove an edit before sending. Community apps cannot approve transfers, change prices, access accounts or register system tools.

## Keep local development separate

Running source from a third-party fork gives that code the normal permissions of your local account. Inspect unfamiliar files as text. Use the trusted playground with the manifest alone to try a new idea. Run the local MCP server only from a revision you trust. Treat app descriptions as untrusted text, including in an AI chat.

## Removing an app

Open **Settings → Developer Mode**. Use the remove button beside the app. Check **Your changes** separately and discard any pending actions you no longer want. Closing an app does not undo an edit you already chose to stage.
