# DotWrite website

[DotWrite Community Edition](https://dotwrite.github.io/) is free forever. The site uses static HTML, CSS and a small script to switch editor examples. Each example links to a full-size screenshot when JavaScript is unavailable. The app source is private. Visit the [community repository](https://github.com/dotWrite/dotWrite) for downloads, Issues and Discussions.

GitHub Pages publishes this repository’s main branch from the root. Review locally before pushing. No build step, tracking script or external font service is required. The site hosts [Inter](assets/Inter-LICENSE.txt) and [Instrument Serif](assets/InstrumentSerif-LICENSE.txt) locally.

## Screenshots and measurements

The examples use fictional drafts in the v0.2.0 production frontend. Screenshots show the real editor in Chromium, including an original workshop graphic embedded in a project plan, meeting notes, merged cells, code, a PDF attachment, Markdown export and a personal draft in dark mode.

Recheck both installer sizes when the release changes. Keep the test conditions beside the paste result. The 127 ms figure is rounded from the median of nine 2,000-cell pastes in headless Chromium on an M3 Pro. It measures the v0.2.0 frontend only. Update the result only with new evidence.

## Search Console

Keep the existing [Google verification tag](https://support.google.com/webmasters/answer/9008080?hl=en) in the homepage head for the URL-prefix property `https://dotwrite.github.io/`. The [sitemap](https://dotwrite.github.io/sitemap.xml) and [robots.txt](https://dotwrite.github.io/robots.txt) use this canonical origin.
