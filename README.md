# Admin Portal

Angular 22 administration portal foundation: standalone components, zoneless change detection,
lazy-loaded feature routes, Angular Material UI, functional HTTP interceptors and global error handling.

## Getting started

```bash
npm install
npm start          # dev server (local environment)
npm run build      # production build
npm test           # unit + integration tests (Vitest)
npm run lint       # ESLint (angular-eslint)
npm run format     # Prettier (use format:check in CI)
```

## Environments

Files live in `src/environments/` and share the `Environment` interface (`environment.model.ts`).
`angular.json` swaps `environment.ts` for the selected file via `fileReplacements`.

| Name  | File                  | Serve            | Build               |
| ----- | --------------------- | ---------------- | ------------------- |
| local | `environment.ts`      | `npm start`      | `ng build --configuration development` |
| dev   | `environment.dev.ts`  | `npm run start:dev` | `npm run build:dev`  |
| tst   | `environment.tst.ts`  | `npm run start:tst` | `npm run build:tst`  |
| prod  | `environment.prod.ts` | -                | `npm run build` / `npm run build:prod` |

API URLs in the dev/tst/prod files are placeholders; replace them. Inject the active config with the
`ENVIRONMENT` token (`core/config/environment.token.ts`).

## Structure (`src/app`)

- `core/` - app-wide singletons: interceptors, global `ErrorHandler`, notification and token services, config.
- `layout/` - shell, header and sidebar components; navigation items.
- `shared/` - reusable components, directives, pipes, models and utils (no feature dependencies).
- `features/` - one folder per feature area, each with its own `*.routes.ts`, lazy loaded from `app.routes.ts`.

To add a feature: create `features/<name>/<name>.routes.ts`, add a lazy route in `app.routes.ts` and a nav item in `layout/nav-items.ts`.

## Error handling

- `errorInterceptor` shows a friendly snackbar for failed HTTP calls and rethrows.
- `GlobalErrorHandler` logs every uncaught error and notifies the user (skipping HTTP errors already notified).
- `authTokenInterceptor` is a placeholder that adds a bearer token to API requests when one is stored.

## Backend (.NET 10)

Layered Web API in `backend/` (`AdminPortal.sln`): `Domain` <- `Application` <- `Infrastructure` <- `Api` (composition root).

```bash
dotnet build backend/AdminPortal.sln
dotnet test backend/AdminPortal.sln
dotnet run --project backend/src/AdminPortal.Api   # http://localhost:8080 (Development)
```

- Environments: `appsettings.json` + `appsettings.{Development,Test,Production}.json`, selected by `ASPNETCORE_ENVIRONMENT`.
- Versioning: URL segment, e.g. `GET /api/v1/ping`.
- Swagger UI: `/swagger` (enabled via `Swagger:Enabled`, on in Development and Test).
- Health: `/health/live`, `/health/ready`.
- Logging: Serilog, configured under `Serilog` in appsettings; compact JSON console output in Production.
- Errors: unhandled exceptions return RFC 7807 ProblemDetails; details only in Development.

## Database
See [database/README.md](database/README.md) and [docs/database](docs/database/naming-conventions.md) for standards, deployment and backup/restore.
