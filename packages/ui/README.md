# @ahgora/ui

Shared React UI components for the ahgora.space monorepo.

## Usage

```tsx
import { Button } from '@ahgora/ui';

function App() {
  return (
    <Button variant="primary" size="md" onClick={() => console.log('clicked')}>
      Click me
    </Button>
  );
}
```

## Components

- **Button**: A customizable button component with variants and sizes

## Testing

Run tests with:

```bash
pnpm test
```

Watch mode:

```bash
pnpm test:watch
```
