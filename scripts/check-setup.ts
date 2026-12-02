/**
 * npm run check
 * Shows which business details and photos are still missing.
 */
import fs from "node:fs";
import path from "node:path";
import { site } from "../src/config/site.ts";
import { IMAGES } from "../src/content/images.ts";

const root = path.resolve(import.meta.dirname, "..");

// 1. Placeholders ([...]) still in site.ts
const todo: string[] = [];
function walk(obj: unknown, prefix = "") {
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [k, v] of Object.entries(obj)) walk(v, prefix ? `${prefix}.${k}` : k);
  } else if (typeof obj === "string" && obj.trim().startsWith("[")) {
    todo.push(prefix);
  }
}
walk(site);

// 2. Photos not yet in public/images
const hasImage = (name: string) =>
  ["jpg", "jpeg", "png", "webp"].some((ext) => fs.existsSync(path.join(root, "public", "images", `${name}.${ext}`)));
const missing = Object.values(IMAGES).filter((img) => !hasImage(img.name));

console.log("\n eTourism setup check\n ────────────────────");

console.log(todo.length
  ? `\n ✗ Business details to fill in (src/config/site.ts):\n${todo.map((t) => `   - ${t}`).join("\n")}`
  : "\n ✓ Business details complete");

if (missing.length) {
  console.log(`\n ✗ Photos to add (public/images/):`);
  for (const img of missing) {
    const q = encodeURIComponent(img.search);
    console.log(`\n   ${img.name}.jpg  —  ${img.where}, ${img.size}`);
    console.log(`     Search:  "${img.search}"`);
    console.log(`     Unsplash: https://unsplash.com/s/photos/${img.search.replace(/ /g, "-")}`);
    console.log(`     Pexels:   https://www.pexels.com/search/${q}/`);
  }
} else {
  console.log("\n ✓ Photos added");
}

const later = [
  ["facebookDomainVerification", "Meta domain verification code"],
  ["social", "Facebook Page link"],
  ["formEndpoint", "Contact form endpoint (optional)"],
  ["metaPixelId", "Meta Pixel ID (optional)"],
].filter(([k]) => (k === "social" ? !site.social.facebook : !(site as Record<string, unknown>)[k]));
if (later.length) console.log(`\n • Add later:\n${later.map(([, d]) => `   - ${d}`).join("\n")}`);
console.log("");
