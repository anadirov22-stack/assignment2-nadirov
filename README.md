Assignment 2 — Expenses API

Student: Ali Nadirov
Group: SE-2535
Variant: 9 — Expenses
Filter: category

Run:
npm install
npm start

Server: http://localhost:3000

Endpoints:
GET / — API information
GET /api/expenses — list expenses
GET /api/expenses?category=Food — filter by category
GET /api/expenses/:id — get one expense
POST /api/expenses — create
PUT /api/expenses/:id — replace
PATCH /api/expenses/:id — update selected fields
DELETE /api/expenses/:id — delete

Architecture:
server.js starts the Express app from app.js. The app registers request ID and logging middleware, parses JSON, and mounts the expenses router. Routes connect paths to validation and controller functions. Controllers call the model and send responses. The model reads and writes data/expenses.json asynchronously.

Express replaces manual HTTP routing, URL matching, JSON parsing, and response handling from Assignment 1.

AI usage:
AI assistance was used for step-by-step guidance and code examples. I reviewed and ran the code and will explain it during the defense.