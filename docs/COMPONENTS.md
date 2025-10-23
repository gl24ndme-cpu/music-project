# Components, Services, and Modules

The Angular application source (`src/`) is not present in this repository snapshot, but the documentation below outlines the intended architecture as referenced in project guides. Use this as a reference until the `src/` code is added.

## Project structure (intended)

```
src/app/
├── core/
│   ├── services/
│   │   ├── auth.service.ts          # Authentication without backend
│   │   ├── api.service.ts           # Deezer API + CORS proxy integration
│   │   ├── user-api.service.ts      # User data in localStorage
│   │   └── fallback-api.service.ts  # Demo/mock data and fallbacks
│   └── components/
│       └── auth-form/               # Login/Registration form component
├── pages/
│   └── search/                      # Search page and results
└── shared/
    └── interfaces/                  # TypeScript interfaces and types
```

## Core services

### AuthService (`core/services/auth.service.ts`)
- **Purpose**: Manage registration, login, logout; store/retrieve users from `localStorage`; issue simple tokens via cookies.
- **Public API (expected)**:
  - `register(user: { email, username, password }): Observable<User>`
  - `login(identifier: string, password: string): Observable<User>`
  - `logout(): void`
  - `getCurrentUser(): User | null`
- **Storage keys**:
  - Users: `localStorage['music_app_users']`
  - Token: cookie `access_token`

### ApiService (`core/services/api.service.ts`)
- **Purpose**: Query Deezer endpoints; automatically use local proxy or JSONP/external proxies; fallback to mock data on errors.
- **Public API (expected)**:
  - `getBySearch(word: string): Observable<SearchResult[]>`
  - `getArtist(id: number): Observable<Artist>`
  - `getAlbum(id: number): Observable<Album>`
- **Notes**: When using RapidAPI, set `X-RapidAPI-Key` header; for the local proxy, hit `http://localhost:3001/deezer`.

### UserApiService (`core/services/user-api.service.ts`)
- **Purpose**: Manage playlists, favorites, and recently played items in `localStorage`.
- **Public API (expected)**:
  - `getPlaylists(userId: number): Playlist[]`
  - `addToPlaylist(userId: number, track: Track): void`
  - `toggleFavorite(userId: number, trackId: number): void`

### FallbackApiService (`core/services/fallback-api.service.ts`)
- **Purpose**: Provide demo/mock search results and entities for offline or error scenarios.
- **Public API (expected)**:
  - `getMockSearchResults(query: string): Observable<SearchResult[]>`

## Components

### AuthFormComponent (`core/components/auth-form`)
- **Purpose**: Provide UI for login and registration, emitting success events and displaying validation errors.
- **Inputs/Outputs (expected)**:
  - `mode: 'login' | 'register'`
  - `submitted: EventEmitter<{ email, username, password }>`

## Pages

### SearchPage (`pages/search`)
- **Purpose**: Main search UI with search input, results lists (tracks, artists, albums), and debug panel for `localStorage`.
- **Interactions**:
  - Calls `ApiService.getBySearch` on input.
  - Uses `UserApiService` to add to playlists and favorites.

## Modules

- `AppModule`: Root module importing Angular Material/CDK, routing, and registering providers for services above.

## Notes

- This document will be expanded with concrete signatures and examples once the `src/` code is available.
