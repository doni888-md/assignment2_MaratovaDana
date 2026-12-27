# Assignment 2 — Songs API with Express (MVC)

- **Full name:** Dana Maratova
- **Group:** SE-2533
- **Last digit of student ID:** 7
- **Variant:** Songs (`/api/songs`, filter by `artist`)

## Install and run

```bash
npm install
npm start      # run the server
npm run dev    # restart on file changes
```

Server runs on `http://localhost:3000` (or `PORT` from the environment).

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | API info |
| GET | `/api/songs` | List songs, optional `?artist=` filter |
| GET | `/api/songs/:id` | Get one song |
| POST | `/api/songs` | Create a song (201 + Location) |
| PUT | `/api/songs/:id` | Replace a song |
| PATCH | `/api/songs/:id` | Partial update |
| DELETE | `/api/songs/:id` | Delete a song (204) |

Unsupported methods return 405 with an `Allow` header; unknown paths return 404.

## Architecture

A request first goes through the request ID middleware, which sets `req.id` and the `X-Request-Id` header, and the logger, which prints a line when the response finishes. Then `express.json()` parses the body. The router matches the method and path and runs the validation middleware for POST, PUT and PATCH, which calls the validation rules from the model. The controller then calls the model functions, which read and write `data/songs.json`, and sends the JSON response with the right status code. Unknown paths reach the not-found middleware, and any error thrown in any layer, including async code, reaches the central error handler registered last.

## What Express replaced

- Reading the request body from the stream by hand (`req.on('data')`, `JSON.parse`) is now `express.json()`.
- My `matchRoute` function with a regular expression for `:id` is now `express.Router()` and `req.params`.
- `new URL(req.url, ...)` and `searchParams` are now `req.query`.
- `res.writeHead(...)`, `JSON.stringify` and `res.end(...)` are now `res.status().json()` and `res.set()`.
- The big `try/catch` in the server is now one error-handling middleware, and Express 5 forwards errors from async functions to it.
- The manual 404 and 405 checks are now the not-found middleware and `router.route().all()`.

## Quick test with curl

```bash
curl -i http://localhost:3000/
curl -i "http://localhost:3000/api/songs?artist=queen"
curl -i -X POST http://localhost:3000/api/songs -H "Content-Type: application/json" -d '{"title":"T","artist":"A","genre":"G","durationSec":100}'
curl -i -X DELETE http://localhost:3000/api/songs
```

Every response contains an `X-Request-Id` header.

## AI usage statement

I used Claude as a tutor: it explained the assignment and helped me build the project step by step. I read and tested every file and I can explain the code.