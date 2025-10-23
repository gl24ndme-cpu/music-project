# Usage Guide

This guide explains how to run the Angular app and the local Deezer CORS proxy, how to switch between demo and real API data, and provides usage examples.

## Prerequisites
- Node.js LTS and npm

## Install dependencies
```bash
npm install
```

## Start the Angular dev server
```bash
npm start
# App at http://localhost:4200
```

## Start the local CORS proxy (optional but recommended)
In a separate terminal from the repo root:
```bash
node proxy-server.js
# Proxy at http://localhost:3001
```

- Health check: `http://localhost:3001/health`
- Deezer via proxy: `http://localhost:3001/deezer/search?q=eminem`

## Using demo data (default)
The application is designed to work without any external API by falling back to mock data. This mode is best for quick demos and development without API keys.

## Switching to real Deezer API via RapidAPI
Follow `API_SETUP.md`. Summary:
1. Get `X-RapidAPI-Key` from RapidAPI.
2. Update the header in `core/services/api.service.ts`.
3. Enable the `getBySearch` real API path and keep fallback on error.

## Switching to real Deezer API via local proxy
1. Run the local proxy (`node proxy-server.js`).
2. Point API calls to `http://localhost:3001/deezer`.
3. Keep fallback for reliability.

## Troubleshooting
- If CORS errors occur, ensure the proxy is running, or enable JSONP/external proxies as described in `CORS_PROXY_SETUP.md`.
- For auth issues, consult `AUTH_TESTING.md` and `DEBUG_AUTH.md`.

## Examples

### cURL examples against the proxy
```bash
# Health
curl http://localhost:3001/health

# Search
curl "http://localhost:3001/deezer/search?q=metallica"

# Artist
curl http://localhost:3001/deezer/artist/13

# Album
curl http://localhost:3001/deezer/album/302127
```

### Pseudocode: Using ApiService in Angular
```ts
// ApiService usage example (assumed signatures)
this.api.getBySearch('eminem').subscribe(results => {
  this.tracks = results.tracks;
});
```

### Pseudocode: Using AuthService
```ts
// Register
this.auth.register({ email, username, password }).subscribe(user => {
  // navigate to app
});

// Login
this.auth.login(identifier, password).subscribe(user => {
  // store user / proceed
});
```

## Next steps
- When `src/` is added, expand docs with exact method signatures and real code examples.
