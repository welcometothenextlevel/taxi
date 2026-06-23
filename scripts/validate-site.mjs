import { existsSync, readFileSync, readdirSync } from "node:fs";

const pages = readdirSync(".").filter((file) => file.endsWith(".html"));
const failures = [];

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const checks = [
    ["title", /<title>[^<]+<\/title>/i],
    ["meta description", /<meta name="description" content="[^"]+"/i],
    ["main landmark", /<main id="main">/i],
    ["skip link", /class="skip-link"/i],
    ["heading", /<h1[\s>]/i],
    ["stylesheet", /href="styles\.css"/i],
    ["script", /src="script\.js"/i],
    ["Melbourne copy", /Melbourne/i],
    ["payment copy", /cards accepted|Card payment|All cards/i],
    ["priority copy", /NDIS|TAC|WorkSafe/i]
  ];

  for (const [label, pattern] of checks) {
    if (!pattern.test(html)) failures.push(`${page}: missing ${label}`);
  }

  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
  for (const [tag] of imgTags) {
    if (!/\salt=/.test(tag)) failures.push(`${page}: image missing alt text`);
    const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
    if (src && !existsSync(src)) failures.push(`${page}: missing image asset ${src}`);
  }
}

const css = readFileSync("styles.css", "utf8");
for (const required of [".mobile-action-bar", ":focus-visible", "@media"]) {
  if (!css.includes(required)) failures.push(`styles.css: missing ${required}`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Validated ${pages.length} HTML pages, shared CSS, and local image assets.`);
