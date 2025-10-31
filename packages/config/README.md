# @ahgora/config

Shared configuration files for the ahgora.space monorepo.

## Contents

- **eslint.js**: Shared ESLint configuration
- **tsconfig.json**: Base TypeScript configuration
- **prettier.json**: Prettier formatting rules

## Usage

### ESLint

In your package's `.eslintrc.js`:

```javascript
module.exports = {
  extends: ['@ahgora/config/eslint'],
};
```

### TypeScript

In your package's `tsconfig.json`:

```json
{
  "extends": "@ahgora/config/typescript",
  "compilerOptions": {
    "outDir": "./dist"
  }
}
```

### Prettier

In your package's `.prettierrc.json`:

```json
"@ahgora/config/prettier"
```
