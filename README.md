# Assignment 2 — Web Application Architecture with Express

## Student

- Name: Ali Nadirov
- Group: SE-2535
- Student ID last digit: 9
- Variant: Expenses
- Filter: category

## Requirements

Node.js 22 or newer, npm, and Express 5.

## Install and run

```bash
npm install
npm start
```

For development with automatic restart

```bash
npm run dev
```

The default address is http://localhost:3000. Set `PORT` to change the port.

## API endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | API information |
| GET | `/api/expenses` | List expenses |
| GET | `/api/expenses?category=Food` | Filter by category, ignoring case |
| GET | `/api/expenses/:id` | Get one expense |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Replace an expense |
| PATCH | `/api/expenses/:id` | Update selected fields |
| DELETE | `/api/expenses/:id` | Delete an expense |

Example request body

```json
{
  "description": "Lunch",
  "amount": 2800,
  "category": "Food",
  "date": "2026-12-12"
}
```

## Expense fields

- `description`: required non-empty string
- `amount`: required finite number greater than zero
- `category`: required non-empty string
- `date`: required valid date in `YYYY-MM-DD` format
- `id`: UUID generated on creation
- `createdAt`, `updatedAt`: ISO timestamps

PATCH requires at least one supported field. Unknown fields are ignored.

## Architecture

`server.js` starts the Express app exported by `app.js`.
The app registers request ID and logging middleware, parses JSON, and mounts the expenses router.
Routes connect methods and paths to validation middleware and controllers.
Controllers call the model and send JSON responses.
The model reads and writes `data/expenses.json` asynchronously, and the validation module contains the field rules.

## What Express Replaced

- The `if` chain in `router.js` → `express.Router()` and `router.route()`.
- Path slicing to get the ID → `req.params.id`.
- `new URL()` and `searchParams` → `req.query`.
- The custom `parseBody()` → `express.json()`.
- The custom `sendJson()` → `res.status().json()`.

## Error handling

- 400: validation failed or invalid JSON.
- 404: expense or route not found.
- 405: method not allowed, with an `Allow` header.
- 500: internal server error with a request ID.

## Postman

Import `postman/assignment2.postman_collection.json`.
Run POST Create Expense before PUT, PATCH, and DELETE. The POST response saves the new ID in the collection variable `expenseId`.
The collection includes five error cases.

AI Usage:

AI was used only to briefly explain a few concepts when I needed clarification. I wrote all the code and completed all the work myself — from designing the API to implementing every endpoint. I followed the guidance, assembled the project, and verified that the API worked correctly using Postman.
