#!/bin/sh
set -e
echo "[entrypoint] Migrations Drizzle..."
node scripts/migrate.mjs
echo "[entrypoint] Démarrage de Next.js..."
exec node server.js
