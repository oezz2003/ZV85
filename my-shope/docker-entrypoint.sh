#!/bin/sh
set -e

mkdir -p /app/public/uploads /app/src/data

# Seed initial JSON data files into mounted volume ONLY if they do not exist yet
if [ -d /app/seed-data ]; then
  for file in /app/seed-data/*.json; do
    [ -e "$file" ] || continue
    base=$(basename "$file")
    if [ ! -e "/app/src/data/$base" ]; then
      cp "$file" "/app/src/data/$base"
    fi
  done
fi

# Non-destructive schema migration: never deletes or overwrites existing records.
# Only adds missing fields or updates legacy labels if changes are detected.
node -e '
const fs = require("fs");
const path = require("path");
const dataDir = "/app/src/data";

// 1. Migrate products.json schema safely
const productsPath = path.join(dataDir, "products.json");
if (fs.existsSync(productsPath)) {
  try {
    const raw = fs.readFileSync(productsPath, "utf-8");
    const products = JSON.parse(raw);
    if (Array.isArray(products)) {
      let changed = false;
      const migrated = products.map((p) => {
        if (!p || typeof p !== "object") return p;
        const next = { ...p };
        if ((!Array.isArray(next.images) || next.images.length === 0) && next.image) {
          next.images = [next.image];
          changed = true;
        }
        if (typeof next.price === "string" && next.price.trim().toLowerCase() === "contact us") {
          next.price = "Price on Request";
          changed = true;
        }
        if (!next.href && next.id) {
          next.href = "/products/" + next.id;
          changed = true;
        }
        return next;
      });
      if (changed) {
        fs.writeFileSync(productsPath, JSON.stringify(migrated, null, 2), "utf-8");
        console.log("[entrypoint] Applied non-destructive schema update to products.json");
      } else {
        console.log("[entrypoint] products.json schema is up to date");
      }
    }
  } catch (err) {
    console.error("[entrypoint] Skipping products.json migration:", err.message);
  }
}

// 2. Migrate brands.json schema safely
const brandsPath = path.join(dataDir, "brands.json");
if (fs.existsSync(brandsPath)) {
  try {
    const raw = fs.readFileSync(brandsPath, "utf-8");
    const brands = JSON.parse(raw);
    if (Array.isArray(brands)) {
      let changed = false;
      const migrated = brands.map((b) => {
        if (!b || typeof b !== "object") return b;
        const next = { ...b };
        if (!next.href && next.name) {
          const slug = String(next.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          next.href = "/brands/" + slug;
          changed = true;
        }
        return next;
      });
      if (changed) {
        fs.writeFileSync(brandsPath, JSON.stringify(migrated, null, 2), "utf-8");
        console.log("[entrypoint] Applied non-destructive schema update to brands.json");
      } else {
        console.log("[entrypoint] brands.json schema is up to date");
      }
    }
  } catch (err) {
    console.error("[entrypoint] Skipping brands.json migration:", err.message);
  }
}
'

chown -R nextjs:nodejs /app/public/uploads /app/src/data

exec su-exec nextjs "$@"
