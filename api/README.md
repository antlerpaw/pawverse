# Pawverse API

Prawdziwy serwer jak Epic: konta, friends, party, creative, multiplayer.
Node stdlib, zero zależności. Agent Chat (Space) nie ma publicznego API,
więc Pawverse ma własne - hostowane na VPS (np. Oracle Always Free).

## Start lokalnie

```sh
node api/server.mjs          # http://localhost:8787/docs
curl localhost:8787/health
curl -X POST localhost:8787/api/v1/auth/register -H 'content-type: application/json' \
  -d '{"name":"ala","password":"secret123"}'
```

Token z register/login wysyłasz jako `Authorization: Bearer <token>`.
Hasła: PBKDF2-SHA256 120k, tylko hash. Sesje: tylko hash tokenu, 30 dni.

## Endpointy

Pełna specyfikacja: [`openapi.json`](openapi.json) / `GET /openapi.json`, docs: `GET /docs`.

- Konta: `POST /api/v1/auth/register|login|logout`, `GET /api/v1/me`,
  `PATCH /api/v1/me/profile`, `GET|PUT /api/v1/me/save` (cloud save),
  `GET /api/v1/players/{name}`
- Friends: `GET /api/v1/friends`, `POST /api/v1/friends/request|accept|decline|remove`
- Party: `POST /api/v1/party` {mode,size:1-4,fill}, `GET /api/v1/party/mine`,
  `POST /api/v1/party/{id}/invite|join|leave|ready|kick`, `PATCH /api/v1/party/{id}`
- Creative: `GET|POST /api/v1/creative`, `GET /api/v1/creative/{code}`,
  `POST /api/v1/creative/{code}/play|like`
- Multiplayer: `GET|POST /api/v1/rooms`, `POST /api/v1/rooms/{id}/join|leave|state`,
  `GET /api/v1/rooms/{id}/events` (SSE stream stanu)
- `GET /api/poi`, `GET /api/emotes`, `GET /health`

## Deploy na VPS

```sh
./api/deploy/deploy.sh user@twoj-vps     # systemd, /opt/pawverse, dane /var/lib/pawverse
# albo Docker:
docker compose -f api/deploy/docker-compose.yml up -d
```

Potem domena + HTTPS przez Caddy (`api/deploy/Caddyfile`), a w grze:
`https://antlerpaw.github.io/pawverse/modes/lobby.html?api=https://api.twojadomena`
(klient: `modes/api-client.js`, `window.PawAPI`). Bez `?api=` gra działa lokalnie.

Env: `PORT`, `HOST`, `DATA_DIR` (albo `PAWVERSE_DB`), `CORS_ORIGIN`.

## Testy

```sh
node --test tests/api.test.mjs tests/api-v1.test.mjs
```
