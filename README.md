# ahgora.space

A modern monorepo powered by Turborepo, featuring Next.js applications, Express API, and shared packages.

## 🚀 Tech Stack

- **Build System**: [Turborepo](https://turbo.build/repo) v2+
- **Package Manager**: [PNPM](https://pnpm.io/) v8+
- **Runtime**: Node.js 20+ LTS
- **Language**: TypeScript 5+
- **Testing**:
  - Unit Tests: [Vitest](https://vitest.dev/)
  - E2E Tests: [Playwright](https://playwright.dev/)
- **Code Quality**:
  - Linting: ESLint
  - Formatting: Prettier
  - Pre-commit Hooks: Husky + lint-staged
- **CI/CD**: GitHub Actions
- **Containerization**: Docker + Docker Compose

## 📦 Project Structure

```
ahgora.space/
├── apps/
│   ├── web/          # Next.js web application (port 3000)
│   ├── api/          # Express.js API server (port 3001)
│   └── admin/        # Next.js admin panel (port 3002)
├── packages/
│   ├── config/       # Shared ESLint, TypeScript, Prettier configs
│   ├── types/        # Shared TypeScript types and interfaces
│   ├── ui/           # Shared React UI components
│   └── database/     # Database client and utilities
├── .github/
│   └── workflows/    # GitHub Actions CI/CD pipelines
├── turbo.json        # Turborepo configuration
├── pnpm-workspace.yaml
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 20+ ([Download](https://nodejs.org/))
- PNPM 8+ (will be installed automatically via packageManager)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/ahgora-space/docs.git
cd docs
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up Husky (for pre-commit hooks)**

```bash
pnpm prepare
```

### Development

Start all applications in development mode:

```bash
pnpm dev
```

This will start:
- Web app: http://localhost:3000
- API server: http://localhost:3001
- Admin panel: http://localhost:3002

### Available Commands

#### Build

Build all apps and packages:

```bash
pnpm build
```

#### Testing

Run all unit tests:

```bash
pnpm test
```

Run E2E tests:

```bash
pnpm test:e2e
```

#### Linting & Formatting

Lint all code:

```bash
pnpm lint
```

Format all code:

```bash
pnpm format
```

Check formatting:

```bash
pnpm format:check
```

#### Type Checking

Type check all packages and apps:

```bash
pnpm type-check
```

#### Clean

Remove all build artifacts and dependencies:

```bash
pnpm clean
```

## 🐳 Docker

### Development with Docker Compose

Start development services (PostgreSQL, Redis):

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### Production with Docker Compose

Build and run all services:

```bash
docker-compose up --build
```

Run in detached mode:

```bash
docker-compose up -d
```

Stop all services:

```bash
docker-compose down
```

### Individual Docker Builds

Build specific app:

```bash
docker build --target web -t ahgora-web .
docker build --target api -t ahgora-api .
docker build --target admin -t ahgora-admin .
```

## 📱 Applications

### Web App (`@ahgora/web`)

Next.js 15 web application with:
- App Router
- Tailwind CSS
- Shared UI components from `@ahgora/ui`
- E2E tests with Playwright

[Learn more](./apps/web/README.md)

### API Server (`@ahgora/api`)

Express.js REST API with:
- TypeScript
- Shared types from `@ahgora/types`
- Database integration from `@ahgora/database`
- Unit tests with Vitest

[Learn more](./apps/api/README.md)

### Admin Panel (`@ahgora/admin`)

Next.js 15 admin application with:
- App Router
- Tailwind CSS
- Shared UI components

[Learn more](./apps/admin/README.md)

## 📚 Packages

### `@ahgora/config`

Shared configuration files (ESLint, TypeScript, Prettier).

### `@ahgora/types`

Shared TypeScript types and interfaces.

### `@ahgora/ui`

Shared React UI components with:
- Component library
- Unit tests with Vitest
- TypeScript support

### `@ahgora/database`

Database client and utilities (placeholder - replace with your preferred solution).

## 🔄 CI/CD

GitHub Actions workflows are configured for:

- **Linting**: ESLint + Prettier checks
- **Type Checking**: TypeScript validation
- **Testing**: Unit tests (Vitest) + E2E tests (Playwright)
- **Building**: Build all apps and packages
- **Caching**: PNPM cache + Turborepo remote cache

Workflows run on:
- Every push to `main`
- Every pull request to `main`

## 🏗️ Turborepo

This monorepo uses Turborepo for:
- **Task orchestration**: Parallel builds and tests
- **Caching**: Local and remote caching for faster builds
- **Dependency management**: Automatic task dependencies

### Turborepo Cache

To enable remote caching:

1. Sign up for [Vercel](https://vercel.com/)
2. Link your repository: `pnpm dlx turbo login`
3. Link to your remote cache: `pnpm dlx turbo link`

## 🤝 Contributing

1. Create a new branch: `git checkout -b feature/my-feature`
2. Make your changes
3. Run tests: `pnpm test`
4. Run linting: `pnpm lint`
5. Commit your changes (pre-commit hooks will run automatically)
6. Push and create a pull request

## 📝 Environment Variables

Copy `.env.example` files in each app and configure:

### API (`apps/api/.env`)

```env
PORT=3001
NODE_ENV=development
DATABASE_URL=
```

## 🔧 Troubleshooting

### PNPM installation fails

Make sure you're using Node.js 20+:

```bash
node --version
```

### Pre-commit hooks not running

Re-install Husky:

```bash
pnpm prepare
```

### Build fails

Clean and reinstall:

```bash
pnpm clean
pnpm install
pnpm build
```

## 📖 Resources

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Turborepo with Next.js](https://turbo.build/repo/docs/guides/frameworks/nextjs)
- [PNPM Workspaces](https://pnpm.io/workspaces)
- [GitHub Actions with Turborepo](https://turbo.build/repo/docs/guides/ci/github-actions)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)

## 📄 License

MIT

## 👥 Team

Built with ❤️ by the ahgora.space team
