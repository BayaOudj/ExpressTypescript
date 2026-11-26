# Books API

A REST API built with Express 5 and TypeScript. Routes map URLs to controllers, controllers validate requests with Zod and send responses, and the service stores books in memory. Restarting the server clears the books.

## Setup

From the project folder, install the locked dependencies and start the development server.

```sh
npm ci
npm run dev
```

The server listens at `http://127.0.0.1:3000`. Use `npm run typecheck` to check types, or run `npm run build` followed by `npm start` to run the compiled app.

## Endpoints

| Method | Path | Success |
| --- | --- | --- |
| POST | `/api/books` | `201 Created` with the new book |
| GET | `/api/books` | `200 OK` with a list of books |
| GET | `/api/books/:id` | `200 OK` with the requested book |
| PATCH | `/api/books/:id` | `200 OK` with the updated book |
| DELETE | `/api/books/:id` | `204 No Content` |

Send POST and PATCH requests with `Content-Type: application/json`. A book has a server-generated UUID and four required fields on creation.

```json
{
  "title": "Dune",
  "author": "Frank Herbert",
  "genre": "Science fiction",
  "available": true
}
```

PATCH accepts one or more of the same four fields. For example, `{"available":false}` updates availability. Invalid data and malformed JSON return `400`. A missing book on GET by ID, PATCH, or DELETE returns `404`.

## Postman tests

With the API running, import [the Books API collection](postman/books.postman_collection.json) into Postman and run the entire collection in order, or run this command in a second terminal.

```sh
postman collection run postman/books.postman_collection.json --no-report-events
```

The collection saves the ID returned by POST, uses it for the remaining CRUD requests, and checks validation failures, malformed JSON, and missing-book responses. The collection deletes the book it creates.

## AI Use

OpenAI Codex helped diagnose TypeScript import errors, connect routes to controllers, review JSON parsing and error handling, and draft the Postman collection and this README.
# ExpressTypescript
