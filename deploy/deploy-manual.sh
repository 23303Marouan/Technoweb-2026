#!/usr/bin/env bash
# ./deploy-manual.sh            -> dernière version (latest)
# ./deploy-manual.sh sha-1234567 -> version précise (ou retour en arrière)
set -euo pipefail
cd "$(dirname "$0")"
export IMAGE_TAG="${1:-latest}"
PORT=$(grep '^APP_PORT=' .env | cut -d= -f2)
PORT="${PORT:-3000}"

echo "[1/3] Téléchargement de l'image (tag : $IMAGE_TAG)"
docker compose -f docker-compose.prod.yml pull app
echo "[2/3] Redémarrage (les migrations Drizzle s'appliquent au démarrage)"
docker compose -f docker-compose.prod.yml up -d --remove-orphans
echo "[3/3] Vérification de /api/health"
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:$PORT/api/health" 2> /dev/null; then
    echo
    echo "Déploiement réussi ($IMAGE_TAG)"
    docker image prune -f > /dev/null
    exit 0
  fi
  sleep 2
done
echo "Le conteneur ne répond pas sur /api/health :"
docker compose -f docker-compose.prod.yml logs --tail=50 app
exit 1
