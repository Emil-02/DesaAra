// Memastikan setiap file lokal yang dirujuk HTML/JS/README benar-benar ada.
import { existsSync, readFileSync } from "node:fs";

const sources = ["index.html", "README.md", "js/data.js", "js/main.js", "js/chatbot.js"];
const patterns = [
  /(?:src|href)="([^"#?:]+)"/g,
  /\]\(([^)#?:]+)\)/g,
  /["'`]((?:\.\/)?(?:assets|css|js|docs)\/[^"'`]+)["'`]/g,
];

const missing = new Set();
for (const file of sources) {
  if (!existsSync(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const pattern of patterns) {
    for (const [, ref] of text.matchAll(pattern)) {
      if (ref.startsWith("/") || ref.includes("${")) continue;
      if (!existsSync(ref)) missing.add(`${file}: ${ref}`);
    }
  }
}

if (missing.size) {
  console.error(`File yang dirujuk tidak ditemukan:\n${[...missing].join("\n")}`);
  process.exit(1);
}
console.log("Semua rujukan file lokal ditemukan.");
