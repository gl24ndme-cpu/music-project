# API Reference

This repository currently contains a local CORS proxy for the Deezer API and an Angular application scaffold. Publicly exposed runtime APIs in this repo are provided by the Express proxy server in `proxy-server.js`.

## Base URL

- Local development (proxy server): `http://localhost:3001`
- Deezer target (proxied): `https://api.deezer.com`

## Endpoints

### GET /health
Health check for the proxy server.

- **Description**: Verifies the proxy is running.
- **Response**: JSON `{ status: "OK", message: "CORS Proxy Server is running" }`
- **Example**:

```bash
curl http://localhost:3001/health
```

### Proxy: /deezer/*
Any path under `/deezer` is proxied to `https://api.deezer.com/*` with origin rewrites.

- **Description**: Proxies requests to the Deezer API to avoid browser CORS restrictions.
- **Path Rewrite**: `^/deezer` is stripped before forwarding.
- **Logs**: The proxy logs each request and response status to stdout.

#### Example: Search tracks
- Deezer API: `GET https://api.deezer.com/search?q={query}`
- Via proxy: `GET http://localhost:3001/deezer/search?q={query}`

```bash
curl "http://localhost:3001/deezer/search?q=eminem"
```

#### Example: Artist details
- Deezer API: `GET https://api.deezer.com/artist/{id}`
- Via proxy: `GET http://localhost:3001/deezer/artist/{id}`

```bash
curl http://localhost:3001/deezer/artist/13
```

#### Example: Album details
- Deezer API: `GET https://api.deezer.com/album/{id}`
- Via proxy: `GET http://localhost:3001/deezer/album/{id}`

```bash
curl http://localhost:3001/deezer/album/302127
```

## Request headers
No special headers are required by the local proxy. You may include any headers supported by Deezer API.

## Errors
- Network or Deezer-side errors are forwarded with the Deezer status code when possible.
- If the proxy is unreachable, ensure it is running on port 3001.

## Notes
- The proxy server enables CORS for all origins using `cors()` middleware.
- For production, deploy the proxy to your infrastructure and point the frontend to that base URL.
