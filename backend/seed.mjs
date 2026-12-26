// Đọc SEED_MEMBERS từ ../script.js và sinh seed.sql, không in hash ra màn hình
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../script.js", import.meta.url), "utf8");
const adminHash = src.match(/ADMIN_HASH\s*=\s*"([0-9a-f]{64})"/)[1];
const block = src.match(/SEED_MEMBERS\s*=\s*\[([\s\S]*?)\n\];/)[1];
const items = [...block.matchAll(/\{([\s\S]*?)\n  \}/g)].map((m) => m[1]);

function field(item, key) {
  const m = item.match(new RegExp(key + ':\\s*"([^"]*)"'));
  return m ? m[1] : "";
}

const rows = items.map((item) => {
  const id = field(item, "id");
  const hash = item.includes("ADMIN_HASH") ? adminHash : field(item, "nameHash");
  const display = field(item, "displayName").replace(/'/g, "''");
  const color = field(item, "color") || "#4da3ff";
  const greeting = field(item, "text").replace(/'/g, "''");
  const isAdmin = /isAdmin:\s*true/.test(item) ? 1 : 0;
  return `INSERT OR IGNORE INTO members (id, name_hash, display_name, greeting, color, is_admin) VALUES ('${id}', '${hash}', '${display}', '${greeting}', '${color}', ${isAdmin});`;
});

writeFileSync(new URL("./seed.sql", import.meta.url), rows.join("\n") + "\n");
console.log("Da sinh seed.sql voi " + rows.length + " thanh vien");