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

- Konta: `POST /api/v1/auth/register|login|logout|logout-all` (sesje
  multi-device, max 5), `GET /api/v1/me`, `PATCH /api/v1/me/profile`,
  `GET|PUT /api/v1/me/save` (cloud save walidowany allowlista, `baseRev`
  optimistic concurrency, 409 przy konflikcie, jednorazowa migracja
  lokalnych postepow z capem coins 20000 / XP 100000, potem coins,
  owned i premium passy nadpisuje serwer), `GET /api/v1/players/{name}`
- Postepy: `GET /api/v1/me/progression|records`,
  `POST /api/v1/me/records` (idempotentne po `id`)
- Sklep/locker server-side: `GET /api/v1/shop`,
  `POST /api/v1/me/shop/buy` {item,id} (cena z katalogu serwera,
  idempotentne), `POST /api/v1/me/locker/equip` {skin} (tylko owned)
- Prywatnosc: `GET /api/v1/me/export` (bez hashy/sesji),
  `DELETE /api/v1/me` {password}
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

Produkcja: warm-135, `https://api.antlerpaw.dynv6.net` (Serveo tunel do
127.0.0.1:8787). Klient `modes/api-client.js` uzywa tej bazy domyslnie,
`?api=https://...` nadpisuje, `?api=off` wylacza. CORS domyslnie tylko
antlerpaw.github.io + localhost, `CORS_ORIGIN` nadpisuje allowliste.

Env: `PORT`, `HOST`, `DATA_DIR` (albo `PAWVERSE_DB`), `CORS_ORIGIN`.

## Testy

```sh
node --test tests/api.test.mjs tests/api-v1.test.mjs
```
