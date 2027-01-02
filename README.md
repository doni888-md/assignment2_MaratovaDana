# Assignment 3 — Songs API with PostgreSQL and iTunes

- **Full name:** Dana Maratova
- **Group:** SE-2533
- **Last digit of student ID:** 7
- **Variant:** Songs (`/api/songs`, filter by `artist`), related table `comments`, iTunes Search API

## Setup from zero

You need Node.js 22+ and PostgreSQL 14+ (with `createdb` and `psql` in `PATH`).

```bash
createdb -U postgres songs_db
psql -U postgres -d songs_db -f db/schema.sql
psql -U postgres -d songs_db -f db/seed.sql
cp .env.example .env          # Windows cmd: copy .env.example .env
npm install
npm start
```

Before `npm start`, put your PostgreSQL password into `DATABASE_URL` in `.env`. The server runs on `http://localhost:3000`. `npm run dev` restarts it on file changes.

Running `schema.sql` again drops both tables and recreates them.

## ER diagram

![ER diagram](docs/er-diagram.png)

One song has many comments. Deleting a song deletes its comments (`ON DELETE CASCADE`).

## Endpoints

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/` | 200, API info | — |
| GET | `/api/songs?artist=<value>` | 200, list (filter is optional and case-insensitive) | — |
| GET | `/api/songs/:id` | 200, song with its `comments` | 404 |
| POST | `/api/songs` | 201 + `Location` | 400 |
| PUT | `/api/songs/:id` | 200 | 400, 404 |
| PATCH | `/api/songs/:id` | 200 | 400, 404 |
| DELETE | `/api/songs/:id` | 204, comments are deleted too | 404 |
| GET | `/api/songs/:id/comments` | 200, list of comments | 404 |
| POST | `/api/songs/:id/comments` | 201, new comment (`author`, `text`) | 400, 404 |
| DELETE | `/api/songs/:id/comments/:commentId` | 204 | 404 |
| GET | `/api/songs/:id/details` | 200, data from iTunes | 404, 502, 504 |

An unsupported method returns 405 with an `Allow` header, an unknown path returns 404, an id that is not a UUID returns 404, and a database error returns 500 with a generic message.

## External API

The service `src/services/itunes.service.js` calls:

```
https://itunes.apple.com/search?term=<artist> <title>&entity=song&limit=25
```

It takes the first result whose artist and track names contain the artist and title of our song, and returns:

```json
{ "data": { "album": "...", "releaseDate": "YYYY-MM-DD", "previewUrl": "https://..." } }
```

A field that iTunes does not send is returned as `null`.

| Failure | Status |
|---|---|
| Song not found in our database | 404 |
| iTunes has no matching song | 404 |
| iTunes is unreachable, answers with an error status or sends invalid data | 502 |
| No answer within 5 seconds | 504 |

## Architecture

A request goes through the request ID middleware, the logger and `express.json()`, then the router, the validation middleware (for POST, PUT and PATCH), the controller and the model. Only models contain SQL, and every value from a request is passed as a query parameter (`$1`, `$2`, ...). Only the service calls `fetch`. Errors from any layer reach the central error handler.

## What changed since Assignment 2

| File | Change |
|---|---|
| `src/models/songs.model.js` | SQL queries instead of reading and writing `data/songs.json` |
| `src/models/comments.model.js` | New: SQL and validation for comments |
| `src/db.js`, `src/uuid.js` | New: connection pool and UUID check |
| `src/controllers/songs.controller.js` | `getOne` adds comments, new `getDetails` |
| `src/controllers/comments.controller.js` | New |
| `src/controllers/info.controller.js` | New endpoints in the list |
| `src/routes/comments.routes.js` | New nested routes |
| `src/routes/songs.routes.js` | `/:id/details` route, model passed to `validate` |
| `src/middleware/validate.js` | Takes the model as an argument, so songs and comments share it |
| `src/services/itunes.service.js` | New: external API call |
| `src/app.js`, `src/server.js` | Comments router, loading `.env` |
| `db/`, `docs/`, `.env.example` | New |
| `data/songs.json` | Removed |

The controllers barely changed because they already called asynchronous model functions (`findAll`, `findById`, `create`, ...). Only the inside of the model was replaced, its function names and returned objects stayed the same.

## Postman

Import `postman/assignment3.postman_collection.json` and run it with the Collection Runner, top to bottom. It creates its own song and comment and deletes them at the end. The iTunes request needs an internet connection.

![Collection Runner](docs/postman-runner.png)

## AI usage statement

I used Claude (Anthropic). For Assignment 2 it explained the task and helped me build the project step by step. For Assignment 3 it wrote the code changes, SQL scripts, ER diagram, Postman collection and this README.
