# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

REST API (Express 5, CommonJS) for a planetarium booking system ("Orione"): shows (`spettacoli`), users (`utenti`) and bookings (`prenotazioni`). Code, identifiers, comments and error messages are in Italian — keep that convention.

## Commands

- `npm install` — install dependencies
- `npm start` — run the server (`node server.js`), default port 3000
- No test suite, linter or build step is configured (`npm test` just exits with an error).

Environment: copy `.env.example` to `.env` (`PORT`, `JWT_SECRET`). `.env` is loaded from the project root in `server.js`.

## Architecture

Request flow: `routes/` → `controllers/` → `services/` → TypeORM repositories.

- **Startup** (`server.js`): `AppDataSource.initialize()` → `PopolaDatabase()` seeds the DB → middleware/routes are mounted → `app.listen`. Routes are mounted under `/api/spettacoli` and `/api/prenotazioni`.
- **Database** (`config/typeorm.conf.js`): SQLite via `better-sqlite3`, file `db/planetario.sql`, `synchronize: true` (schema is auto-created from the entities). Entities are loaded by glob from `models/*.js`.
- **Models** use TypeORM `EntitySchema` (no decorators/classes). Repositories are fetched by entity **name** string (`"Spettacolo"`, `"Utente"`, `"Prenotazione"`). Relations on `Prenotazione` are named `utenti` / `spettacoli` (plural) with join columns `utente_id` / `spettacolo_id`; queries and `create()` calls must use those relation names.
- **Services** get repositories lazily (`const repoX = () => AppDataSource.getRepository(...)`) because the module is required before the DataSource is initialized.
- **Seeding** (`lib/sql.conf.js`): if all three tables are empty, `seeds/seme.sql` is split on `;` and executed statement by statement in a transaction. To reset data, delete `db/planetario.sql` and restart.
- **Validation**: zod v4 in controllers (`z.safeParse(schema, input)`). Each controller defines a full schema including `id`, then `.omit({ id: true })` for input. `lib/schemaById.filter.js` provides the shared `:id` params schema.
- **Errors**: throw `HttpError(status, message)` (`lib/http.error.js`) from controllers/services. Express 5 forwards rejected async handlers automatically, so no try/catch or `next(err)` is needed. `middleware/centralError.middleware.js` turns `HttpError` into `{ errore: message }` with its status; anything else becomes 500.
- Business rules live in services (e.g. booking checks show/user existence and returns 409 when `posti` is exhausted). Allowed `pubblico` values (`bambini`, `famiglie`, `esperti`) and user `ruolo` are enforced only by zod/seed, not by the DB.
- `jsonwebtoken` and `JWT_SECRET` are present but no auth middleware is implemented yet.

## Known incomplete code

The `prenotazioni` path is a work in progress: `services/prenotazioni.service.js` doesn't take the parsed body as a parameter, doesn't import `HttpError`, uses repository name `"Prenotazioni"` (entity is `"Prenotazione"`) and singular relation names; the controller checks `!risultato` instead of `!risultato.success`. Some controllers in `spettacoli.controller.js` assign to an undeclared `data` variable.
