import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const pagePath = path.join(root, "app", "page.tsx");
const lines = fs.readFileSync(pagePath, "utf8").split(/\r?\n/);
const body = lines.slice(4, 477).map((l) => {
  if (/^type /.test(l)) return "export " + l;
  if (/^const CATEGORY/.test(l)) return "export " + l;
  if (/^const PRODUCTS/.test(l)) return "export " + l;
  return l;
});
const tail = `
export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatRub(n: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(n);
}
`;
const outDir = path.join(root, "lib");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "products.ts"), body.join("\n") + tail);
