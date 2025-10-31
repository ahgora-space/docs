# @ahgora/api

Express.js API server for ahgora.space.

## Getting Started

1. Copy the environment file:

```bash
cp .env.example .env
```

2. Run the development server:

```bash
pnpm dev
```

The API will be available at [http://localhost:3001](http://localhost:3001).

## API Endpoints

- `GET /health` - Health check endpoint
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user

## Testing

Run tests:

```bash
pnpm test
```

Watch mode:

```bash
pnpm test:watch
```
