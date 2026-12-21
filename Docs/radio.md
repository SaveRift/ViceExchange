# Repo Radio

[Back to ViceExchange](../README.md) · [Browse the directory](catalog.md)

<picture>
  <source media="(max-width: 680px)" srcset="images/radio-mobile.svg">
  <img width="100%" src="images/radio.svg" alt="Daily repository commits over 28 days beside the app and website counts">
</picture>

Each bar represents one UTC day, oldest on the left. The rightmost bar covers the date in the caption up to the last refresh. The busiest day sets the scale. A short, dim tick marks a day with no commits. The moving tuner is decorative.

The counts come from the directory entries in [Apps](../Apps/) and [Websites](../Websites/). When GitHub provides the public repository’s star and fork counts, they appear in the caption too. Local runs omit them. Save files, player activity and account information never enter the chart.

## Refresh the snapshot

From a full Git checkout with Node.js 22.12 or later, run the following command.

```sh
node tools/radio.mjs
```

The [collector](../tools/radio-data.mjs) reads the current branch’s commit dates and the directory. The [renderer](../tools/radio.mjs) writes the two images and updates the dated README caption. A shallow clone can omit older activity.

On the public upstream repository, the [workflow](../.github/workflows/radio.yml) is scheduled for 04:17 UTC each day. Maintainers can also select **Actions → Repo Radio → Run workflow** on the default branch. GitHub Actions needs permission to commit the generated files on that branch. If a run is delayed or cannot write, the last dated snapshot stays visible.

Automatic refresh commits carry the trailer `Repo-Radio: automatic` and stay out of the totals.
