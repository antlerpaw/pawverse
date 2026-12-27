#!/bin/sh
# VPS (Oracle Always Free / dowolny): ./api/deploy/deploy.sh user@host
set -eu
HOST="$1"
ssh "$HOST" 'sudo useradd -r -m -d /var/lib/pawverse pawverse 2>/dev/null || true; sudo mkdir -p /opt/pawverse/api /var/lib/pawverse; sudo chown -R pawverse:pawverse /var/lib/pawverse'
scp api/server.mjs "$HOST:/tmp/server.mjs"
scp api/deploy/pawverse-api.service "$HOST:/tmp/pawverse-api.service"
ssh "$HOST" 'sudo mv /tmp/server.mjs /opt/pawverse/api/server.mjs; sudo mv /tmp/pawverse-api.service /etc/systemd/system/; sudo systemctl daemon-reload; sudo systemctl enable --now pawverse-api; curl -s localhost:8787/health'
echo "OK. Podepnij domene w Caddy (api/deploy/Caddyfile), potem gra: ?api=https://api.twojadomena"
