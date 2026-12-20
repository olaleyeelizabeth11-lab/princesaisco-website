// Looks in public/products for photos and writes lib/images.generated.json.
// A photo named after a product slug (for example seamless-carbon-steel-pipe.jpg)
// is used for that product. A photo named hero.jpg is used in the home page hero.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.join(root, "public", "products");
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

fs.mkdirSync(dir, { recursive: true });

const map = {};
for (const file of fs.readdirSync(dir)) {
  const ext = path.extname(file).toLowerCase();
  if (!exts.has(ext)) continue;
  map[path.basename(file, path.extname(file)).toLowerCase()] = `/products/${file}`;
}

fs.writeFileSync(
  path.join(root, "lib", "images.generated.json"),
  JSON.stringify(map, null, 2) + "\n"
);
console.log(`Found ${Object.keys(map).length} photo(s) in public/products`);
