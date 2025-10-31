# @ahgora/types

Shared TypeScript types and interfaces for the ahgora.space monorepo.

## Usage

```typescript
import type { User, ApiResponse } from '@ahgora/types';

const user: User = {
  id: '1',
  email: 'user@example.com',
  name: 'John Doe',
  createdAt: new Date(),
  updatedAt: new Date(),
};

const response: ApiResponse<User> = {
  success: true,
  data: user,
};
```
