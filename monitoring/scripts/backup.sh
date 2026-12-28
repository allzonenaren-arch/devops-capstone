#!/bin/bash
set -euo pipefail
DIR=/home/ubuntu/backups
APP=devops-capstone-container
FILE="$DIR/app-$(date +%F_%H%M%S).log.gz"

mkdir -p "$DIR"
# 1. Log backup
docker logs "$APP" 2>&1 | gzip > "$FILE"
# 2. Log cleanup (backup success aana apram dhaan)
truncate -s 0 "$(docker inspect --format '{{.LogPath}}' "$APP")"
# 3. 7 naal-ku mela irukkura backups delete
find "$DIR" -name '*.log.gz' -mtime +7 -delete

echo "$(date): backup done -> $FILE"
