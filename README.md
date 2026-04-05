# Zorvyn Assignment Backend

A secure TypeScript + Express + MongoDB backend for user management, financial record management, and dashboard summaries.

## Table of Contents

1. Overview
2. Features
3. Tech Stack
4. Project Structure
5. Prerequisites
6. Installation
7. Environment Variables
8. Running the Project
9. API Base URL
10. Authentication and Authorization
11. Security Controls
12. Request Validation (Joi)
13. API Endpoints
14. Data Models
15. Pagination and Filtering
16. Error Response Format
17. Build and Production
18. Troubleshooting
19. Future Improvements

## Overview

This backend exposes REST APIs for:

- Creating and authenticating users
- Creating, listing, updating, deleting financial records
- Fetching dashboard aggregates (income, expense, balance, category totals)

The codebase follows a clear separation of concerns:

- `routes`: route declarations and middleware chain
- `controllers`: business logic
- `models`: Mongoose schemas and model methods
- `middleware`: auth, role checks, request validation, and security protections
- `validators`: Joi schemas for input validation
- `constants`: centralized application/domain constants
- `utils`: shared helper functions

## Features

- JWT-based authentication
- Role-based authorization (`admin`, `analyst`, `viewer`)
- Joi request validation for body/query/params
- Helmet security headers
- Login rate limiting to reduce brute-force attempts
- Request logging via Morgan
- Mongoose models with password hashing
- Constants-driven configuration for status codes, messages, paths, and limits

## Tech Stack

- Node.js
- Express
- TypeScript
- MongoDB + Mongoose
- Joi
- jsonwebtoken
- bcryptjs
- helmet
- express-rate-limit
- morgan

## Project Structure

```text
.
├── src
│   ├── app.ts
│   ├── server.ts
│   ├── config
│   │   └── db.ts
│   ├── constants
│   │   ├── app.constants.ts
│   │   └── domain.constants.ts
│   ├── controllers
│   │   ├── user.controller.ts
│   │   ├── record.controller.ts
│   │   └── dashboard.controller.ts
│   ├── middleware
│   │   ├── auth.middleware.ts
│   │   ├── role.middleware.ts
│   │   ├── validation.middleware.ts
│   │   ├── logging.middleware.ts
│   │   └── security.middleware.ts
│   ├── models
│   │   ├── user.model.ts
│   │   └── record.model.ts
│   ├── routes
│   │   ├── user.routes.ts
│   │   ├── record.routes.ts
│   │   └── dashboard.routes.ts
│   ├── utils
│   │   └── env.ts
│   └── validators
│       ├── user.validation.ts
│       └── record.validation.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js (recommended: `>= 18`)
- npm
- MongoDB instance (local or cloud)

Notes:

- Some dependencies in this project currently declare modern Node engine ranges.
- Running on Node 18+ is recommended for best compatibility.

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/zorvyn_assignment
JWT_SECRET=replace_with_a_strong_secret
```

Required variables:

- `MONGO_URI`: MongoDB connection URI
- `JWT_SECRET`: JWT signing secret

Optional:

- `PORT`: server port (default: `5000`)

## Running the Project

Development mode:

```bash
npm run dev
```

Build TypeScript:

```bash
npm run build
```

Run built app:

```bash
npm start
```

## API Base URL

By default:

```text
http://localhost:5000
```

Health check:

- `GET /` -> `API Running`

## Authentication and Authorization

### Authentication

- Login endpoint returns a JWT token.
- Protected endpoints require `Authorization: Bearer <token>`.

### Authorization (Role-based)

Roles:

- `admin`
- `analyst`
- `viewer`

Access policy:

- User creation: `admin`
- Record creation/update/delete: `admin`
- Record listing: `admin`, `analyst`
- Dashboard summary: `admin`, `analyst`

## Security Controls

### Helmet

Global `helmet()` middleware is enabled in app bootstrap to set secure HTTP headers.

### Rate Limiting (Login)

Login endpoint is limited by IP:

- Window: `15 minutes`
- Max attempts: `5`
- Exceed response message: `Too many login attempts, please try again later.`

### Request Logging

Global request logging is enabled using Morgan middleware.

- Format: `combined`
- Health-check route (`GET /`) logging is skipped by default
- Applied globally before route handlers

### JWT Hardening

- Enforces `Bearer` scheme
- Verifies token with expected algorithm (`HS256`)
- Rejects malformed/invalid payloads

### Password Security

- Passwords are hashed using bcrypt pre-save hook
- Password field is excluded by default in model queries (`select: false`)

## Request Validation (Joi)

Validation middleware checks:

- `req.body`
- `req.query`
- `req.params`

Behavior:

- Rejects unknown fields for validated segments
- Removes unknown fields for accepted payloads (`stripUnknown`)
- Returns all validation issues in one response (`abortEarly: false`)

## API Endpoints

## 1. User APIs

### Login

- `POST /api/users/login`
- Public
- Rate-limited

Request body:

```json
{
    "email": "admin@example.com",
    "password": "StrongPass123"
}
```

Success response (200):

```json
{
    "message": "Login successful",
    "token": "<jwt-token>",
    "user": {
        "id": "...",
        "name": "Admin",
        "email": "admin@example.com",
        "role": "admin"
    }
}
```

### Create User

- `POST /api/users/create`
- Protected
- Roles: `admin`

Request body:

```json
{
    "name": "Analyst User",
    "email": "analyst@example.com",
    "password": "StrongPass123",
    "role": "analyst"
}
```

Success response (201):

```json
{
    "_id": "...",
    "name": "Analyst User",
    "email": "analyst@example.com",
    "role": "analyst",
    "status": "active"
}
```

## 2. Record APIs

### Create Record

- `POST /api/records/`
- Protected
- Roles: `admin`

Request body:

```json
{
    "amount": 5000,
    "type": "income",
    "category": "salary",
    "date": "2026-04-01T00:00:00.000Z",
    "note": "April salary"
}
```

### Get Records

- `GET /api/records/`
- Protected
- Roles: `admin`, `analyst`

Query params (optional):

- `type`: `income | expense`
- `category`: string
- `page`: integer (default `1`)
- `limit`: integer (default `5`, max `100`)

Example:

```text
GET /api/records?type=income&category=salary&page=1&limit=10
```

Success response (200):

```json
{
    "total": 2,
    "page": 1,
    "pages": 1,
    "records": [
        {
            "_id": "...",
            "amount": 5000,
            "type": "income",
            "category": "salary"
        }
    ]
}
```

### Update Record

- `PUT /api/records/:id`
- Protected
- Roles: `admin`

Request body (at least one field required):

```json
{
    "amount": 5200,
    "note": "Adjusted amount"
}
```

### Delete Record

- `DELETE /api/records/:id`
- Protected
- Roles: `admin`

Success response (200):

```json
{
    "message": "Record deleted successfully"
}
```

## 3. Dashboard API

### Get Summary

- `GET /api/dashboard/`
- Protected
- Roles: `admin`, `analyst`

Success response (200):

```json
{
    "totalIncome": 10000,
    "totalExpense": 3500,
    "balance": 6500,
    "categoryWise": [
        {
            "_id": "salary",
            "total": 10000
        },
        {
            "_id": "food",
            "total": 1200
        }
    ]
}
```

## Data Models

## User

Fields:

- `name`: string, required
- `email`: string, required, unique, normalized
- `password`: string, required, hashed, excluded by default
- `role`: `admin | analyst | viewer`, default `viewer`
- `status`: `active | inactive`, default `active`

## Record

Fields:

- `amount`: number, required
- `type`: `income | expense`, required
- `category`: string, required
- `date`: date, default now
- `note`: optional string

## Pagination and Filtering

Record listing supports:

- Filtering by `type`
- Filtering by `category`
- Pagination via `page` and `limit`

Returned metadata:

- `total`: total matching records
- `page`: current page
- `pages`: total pages

## Error Response Format

Most failures return a consistent shape:

```json
{
    "message": "Some error message"
}
```

Validation failures return:

```json
{
    "message": "Validation failed",
    "errors": ["\"email\" must be a valid email", "\"password\" is required"]
}
```

## Build and Production

1. Build the project:

```bash
npm run build
```

2. Start production server:

```bash
npm start
```

3. Ensure production `.env` values are set:

- Strong `JWT_SECRET`
- Correct `MONGO_URI`
- Suitable `PORT`

## Troubleshooting

### App fails on startup with configuration error

- Confirm `.env` exists
- Confirm `MONGO_URI` and `JWT_SECRET` are set

### Mongo connection fails

- Validate Mongo URI format
- Ensure database server/network is reachable

### Unauthorized on protected endpoints

- Check `Authorization` header format: `Bearer <token>`
- Ensure token is not expired

### Rate limit on login

- Wait for limit window to reset (15 minutes)
- Reduce repeated failed login attempts
