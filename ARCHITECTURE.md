# mini-erp-crm-portal

## How it works

The client adds /api to the configured server origin. Set VITE_API_BASE_URL without /api for a separate origin. The development default is localhost:5000. Production requires a same-origin /api proxy if unset. Express in server/ owns the database connection.

Start with [client/src/config.ts](client/src/config.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
cd client
npm ci --ignore-scripts
npm run build
```

The web output is in `client/dist/`. Set VITE_API_BASE_URL explicitly for an existing remote service. Check sign-in and inventory with test data.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
