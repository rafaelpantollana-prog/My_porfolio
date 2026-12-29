// Proves the live Vercel site is serving THIS repo's current production build.
// Usage: npm run build && npm run verify:live   (after pushing to master)
// Compares the hashed JS/CSS asset names in dist/index.html against the live
// site's HTML. Exit 1 = divergence (not deployed yet, wrong branch, or stale).
import { readFileSync, existsSync } from "node:fs";

const LIVE_URL = process.env.LIVE_URL || "https://johnrafael-lake.vercel.app";

function assets(html) {
  return [...html.matchAll(/assets\/index-[^"']+\.(?:js|css)/g)].map((m) => m[0]).sort();
}

if (!existsSync("dist/index.html")) {
  console.error("FAIL: dist/index.html not found — run `npm run build` first.");
  process.exit(1);
}
const local = assets(readFileSync("dist/index.html", "utf8"));

const res = await fetch(LIVE_URL, { headers: { "cache-control": "no-cache" } });
if (!res.ok) {
  console.error(`FAIL: live site returned HTTP ${res.status} for ${LIVE_URL}`);
  process.exit(1);
}
const live = assets(await res.text());

const same = JSON.stringify(local) === JSON.stringify(live);
console.log("local build :", local.join(", ") || "(none)");
console.log("live Vercel :", live.join(", ") || "(none)");
if (same) {
  console.log("PASS: live Vercel is serving the current local production build.");
} else {
  console.error(
    "FAIL: live assets differ from local build. Push to master and wait for the " +
      "Vercel deployment to finish (Deployments tab), then run this again.",
  );
  process.exit(1);
}
