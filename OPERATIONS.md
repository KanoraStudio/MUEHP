# MUEHP operations

The site is a static Cloudflare Worker assets deployment. Its source files are
index.html, style.css, script.js and assets/. The build creates dist/ without
changing source files.

## Local checks

Run `node check.mjs` and `node build.mjs`. Check dist/index.html and the assets referenced by it.
Review the page at desktop and narrow mobile widths before deployment.

## Deployment

Use the authorized Cloudflare account and run `npx wrangler deploy` after
building. The Worker name is mine-unity-edi as configured in wrangler.jsonc.
Verify the public URL https://mine-unity-edi.ks-software.workers.dev/ and
the updated page and image. Do not commit .wrangler/, dist/, or credentials.

## Recovery

Use the Cloudflare dashboard's Worker deployments to restore a known good
deployment, or check out the previous Git commit, rebuild and deploy it.
Check the public URL after recovery.

Game source is maintained separately in KanoraStudio/MUEG. Website content
should distinguish tested desktop behavior from mobile and deployment work
that still needs verification. Account and cloud learning features are
planned; local world saves remain on the player's device.
