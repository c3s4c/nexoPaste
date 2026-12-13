# NexoPaste

A modern, fast, and secure **pastebin** built on Cloudflare Workers. NexoPaste lets you share **text and code** with syntax highlighting, optional password protection, and automatic expiration. A [Nexorium](https://nexorium.ir) project.

> NexoPaste is text-only. File uploads (Cloudflare R2) are intentionally not part of this project.

## Features

- 📝 **Text sharing** — share code snippets and plain text
- 🎨 **Syntax highlighting** — JavaScript, TypeScript, Python, Go, C/C++, JSON, YAML, Markdown, CSS, Shell, and more
- 🔒 **Password protection** — create private pastes with a password
- ⏰ **Expiration settings** — from 1 minute up to 1 month (or never)
- 🌐 **Modern UI** — clean, responsive interface built with React and Tailwind CSS
- 🚀 **Fast performance** — powered by Cloudflare Workers edge computing
- 📱 **Mobile friendly** — responsive design on every device
- 🔗 **REST API** — programmatic access for creating and reading pastes

## Tech stack

- **Backend**: Cloudflare Workers with [Nitro](https://nitro.build) (H3)
- **Frontend**: React 18 + TypeScript + TanStack Router / TanStack Start
- **Database**: Cloudflare D1 (SQLite) with Drizzle ORM
- **Styling**: Tailwind CSS + Radix UI components
- **Editor**: Prism-based code editor

## Domains

NexoPaste serves the same Worker on two custom domains:

- `https://nexopaste.nexorium.ir` — the canonical app URL
- `https://p.nexorium.ir` — the short domain used for paste links (`https://p.nexorium.ir/detail/<id>`)

The short domain is what the app shows in the **Copy URL** button and returns in the API `url` field (`SHORT_URL`). The canonical URL is exposed as `BASE_URL`, e.g. in `<link rel="canonical">` metadata.

## Getting started

### Prerequisites

- Node.js 18+
- A Cloudflare account
- Wrangler CLI (bundled as a dependency, or install globally with `npm install -g wrangler`)

Log in to Cloudflare:

```bash
wrangler login
wrangler whoami
```

### 1. Install dependencies

```bash
yarn install
```

### 2. Create the D1 database

Create a D1 database in the Cloudflare dashboard (or with Wrangler):

```bash
wrangler d1 create nexopaste
```

Copy the `database_id` it prints and paste it into `wrangler.toml`. Then apply the schema:

```bash
# Remote (production)
yarn db:migrate:remote

# Local (development)
yarn db:migrate:local
```

### 3. Configure `wrangler.toml`

```toml
name = "nexopaste"
# account_id is optional; Cloudflare's build environment provides it.
# account_id = "<YOUR_ACCOUNT_ID>"

[vars]
ENVIRONMENT = "production"
BASE_URL = "https://nexopaste.nexorium.ir"
SHORT_URL = "https://p.nexorium.ir"

[[routes]]
pattern = "nexopaste.nexorium.ir"
custom_domain = true

[[routes]]
pattern = "p.nexorium.ir"
custom_domain = true

[[d1_databases]]
binding = "DB"
database_name = "nexopaste"
database_id = "<YOUR_DATABASE_ID>"
migrations_dir = "./drizzle"
```

Replace `<YOUR_DATABASE_ID>` with your own value.

### 4. Development

```bash
yarn dev
```

The dev server runs at `http://localhost:3000`. For local environment variables, edit `.dev.vars` (`BASE_URL` / `SHORT_URL`).

### 5. Build

```bash
yarn build
```

### 6. Deploy

```bash
yarn build
wrangler deploy
```

## Database migrations with Drizzle ORM

The schema lives in `server/database/schema.ts`. After changing it:

```bash
# Generate migration files
yarn db:generate

# Apply migrations locally / remotely
yarn db:migrate:local
yarn db:migrate:remote
```

## API reference

### Create a paste

**Endpoint**: `POST /api/create`

```json
{
  "content": "console.log('Hello World');",
  "isPrivate": false,
  "language": "javascript",
  "share_password": "",
  "expire": 3600
}
```

Parameters:

- `content` (string, required) — the text content to share
- `isPrivate` (boolean, optional) — password-protect the paste (default `false`)
- `language` (string, optional) — syntax highlighting language (default `"text"`)
- `share_password` (string, optional) — password for private pastes
- `expire` (number, optional) — expiration in seconds (`0` = never)

Response:

```json
{
  "id": "opNGEX",
  "url": "https://p.nexorium.ir/detail/opNGEX",
  "content": "console.log('Hello World');",
  "expire": 3600,
  "language": "javascript",
  "create_time": 1705587763620
}
```

### Get a paste

**Endpoint**: `GET /api/get?id=<paste_id>&share_password=<password>`

```json
{
  "content": "console.log('Hello World');",
  "url": "https://p.nexorium.ir/detail/opNGEX",
  "language": "javascript",
  "create_time": 1705587763620
}
```

### Get raw paste content

**Endpoint**: `GET /raw/<paste_id>?share_password=<password>`

Returns the raw text content with `Content-Type: text/plain`.

### Update a paste

**Endpoint**: `POST /api/update`

```json
{
  "id": "opNGEX",
  "content": "updated content",
  "edit_password": "<the edit password>"
}
```

### Command line example

```bash
curl 'https://nexopaste.nexorium.ir/api/create' \
  -H 'Content-Type: application/json' \
  -d '{
    "content": "console.log(\"Hello World\");",
    "language": "javascript",
    "expire": 3600
  }'
```

## Project structure

```
app/                 React frontend (TanStack Start)
  components/        UI components
  pages/             Page components
  routes/            Route definitions + head metadata
  locales/           Translations (en, zh, ja, ru, es, id)
server/              Nitro backend
  api/               API handlers (create / get / update)
  routes/raw/        Raw text route
  database/          Drizzle schema + D1 client
drizzle/             SQL migrations
test/                Vitest tests
```

## Configuration

Environment variables (set in `wrangler.toml` under `[vars]`):

- `ENVIRONMENT` — set to `production` for production
- `BASE_URL` — canonical app URL (e.g. `https://nexopaste.nexorium.ir`)
- `SHORT_URL` — short link domain used for paste links (e.g. `https://p.nexorium.ir`)

## Testing

```bash
yarn test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally with `yarn dev`
5. Open a pull request

## License

MIT — see the [LICENCE](LICENCE) file. Based on the original [pastebin-worker](https://github.com/xiadd/pastebin-worker) by xiadd.
