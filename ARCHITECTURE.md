# booking

## How it works

The UI loads only after the Supabase URL and public key are provided. Supabase owns authentication and storage. Keep service-role keys out of the browser and enforce row-level access in the database.

Start with [src/config.ts](src/config.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Check the unconfigured state, then sign in to a test project and check that a separate account cannot read your bookings.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
