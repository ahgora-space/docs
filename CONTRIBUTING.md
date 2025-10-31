# Contributing to ahgora.space

Thank you for your interest in contributing to ahgora.space! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/docs.git`
3. Install dependencies: `pnpm install`
4. Create a new branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### 1. Make Your Changes

- Follow the existing code style
- Write tests for new features
- Update documentation as needed

### 2. Code Quality Checks

Before committing, ensure your code passes all checks:

```bash
# Lint your code
pnpm lint

# Type check
pnpm type-check

# Run tests
pnpm test

# Format code
pnpm format
```

### 3. Commit Your Changes

We use Husky to run pre-commit hooks that will:
- Lint and format staged files
- Ensure code quality before commits

```bash
git add .
git commit -m "feat: add new feature"
```

### Commit Message Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add user authentication
fix: resolve navigation bug in admin panel
docs: update installation instructions
```

### 4. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a pull request on GitHub.

## Project Structure

```
ahgora.space/
├── apps/          # Applications (web, api, admin)
├── packages/      # Shared packages (ui, types, config, database)
├── .github/       # GitHub Actions workflows
└── ...
```

## Adding a New Package

1. Create a new directory under `packages/`
2. Add a `package.json` with the name `@ahgora/package-name`
3. Add the package to `pnpm-workspace.yaml` (if needed)
4. Configure TypeScript, ESLint, etc.

Example `package.json`:

```json
{
  "name": "@ahgora/package-name",
  "version": "0.0.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts"
}
```

## Adding a New App

1. Create a new directory under `apps/`
2. Set up the application framework (Next.js, Express, etc.)
3. Add dependencies to the app's `package.json`
4. Configure the build in `turbo.json` if needed

## Testing

### Unit Tests (Vitest)

Run unit tests:

```bash
pnpm test
```

Run tests in watch mode:

```bash
pnpm test:watch
```

### E2E Tests (Playwright)

Run E2E tests:

```bash
pnpm test:e2e
```

Run E2E tests in UI mode:

```bash
pnpm test:e2e:ui
```

## Code Style

We use:
- **ESLint** for linting
- **Prettier** for formatting
- **TypeScript** strict mode

Your code will be automatically formatted on commit.

## Pull Request Process

1. **Ensure all tests pass**: `pnpm test`
2. **Ensure build succeeds**: `pnpm build`
3. **Update documentation** if needed
4. **Describe your changes** in the PR description
5. **Link related issues** if applicable
6. Wait for review from maintainers

## Pull Request Checklist

- [ ] Code follows the project's code style
- [ ] Tests added/updated for changes
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Commit messages follow convention
- [ ] No TypeScript errors
- [ ] No ESLint warnings/errors

## Getting Help

- Open an issue for bugs or feature requests
- Ask questions in discussions
- Review existing documentation

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community

Thank you for contributing! 🎉
