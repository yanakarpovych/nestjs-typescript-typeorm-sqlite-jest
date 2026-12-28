# Car Valuation API

REST API built with NestJS for user authentication and car valuation based on submitted vehicle reports.

## Technologies

- Node.js
- NestJS
- TypeScript
- TypeORM
- SQLite
- class-validator
- cookie-session
- Jest

## Features

### Authentication

- User registration
- User sign-in and sign-out
- Password hashing with scrypt
- Cookie-based sessions
- Current user endpoint

### Users

- Retrieve users
- Retrieve a user by ID
- Update user information
- Delete users
- Admin-only user management

### Car Reports

- Submit vehicle reports
- Associate reports with users
- Approve reports as an administrator
- Estimate vehicle prices using approved reports

## API Endpoints

| Method | Endpoint        | Description              |
| ------ | --------------- | ------------------------ |
| POST   | `/auth/signup`  | Register a user          |
| POST   | `/auth/signin`  | Sign in                  |
| POST   | `/auth/signout` | Sign out                 |
| GET    | `/auth/whoami`  | Get current user         |
| GET    | `/users`        | Get all users (admin)    |
| GET    | `/users/:id`    | Get user by ID (admin)   |
| PATCH  | `/users/:id`    | Update user (admin)      |
| DELETE | `/users/:id`    | Delete user (admin)      |
| GET    | `/reports`      | Estimate car price       |
| POST   | `/reports`      | Create a car report      |
| PATCH  | `/reports/:id`  | Approve a report (admin) |

## Installation

```bash
npm install
```

Create `.env.development`:

```env
DB_NAME=db.sqlite
COOKIE_KEY=your_long_random_secret
```

## Database

Run migrations:

```bash
npm run migration:run
```

Revert the last migration:

```bash
npm run migration:revert
```

## Running the application

```bash
npm run start:dev
```

The API runs on port 3000 by default.

## Testing

```bash
npm test
npm run test:e2e
```

## Build

```bash
npm run build
```
