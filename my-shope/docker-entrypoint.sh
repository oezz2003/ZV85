#!/bin/sh
set -e

mkdir -p /app/public/uploads /app/src/data

# Seed initial JSON data files into mounted volume if they do not exist yet
if [ -d /app/seed-data ]; then
  for file in /app/seed-data/*.json; do
    [ -e "$file" ] || continue
    base=$(basename "$file")
    if [ ! -e "/app/src/data/$base" ]; then
      cp "$file" "/app/src/data/$base"
    fi
  done
fi

chown -R nextjs:nodejs /app/public/uploads /app/src/data

exec su-exec nextjs "$@"
