# @ahgora/database

Database client and utilities for the ahgora.space monorepo.

## Usage

```typescript
import { db } from '@ahgora/database';

await db.connect();

const user = await db.createUser({
  email: 'user@example.com',
  name: 'John Doe',
});

console.log(user);

await db.disconnect();
```

## Note

This is a placeholder implementation. Replace with your preferred database solution (e.g., Prisma, Drizzle, TypeORM).
