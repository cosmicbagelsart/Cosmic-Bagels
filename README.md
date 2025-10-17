# Next.js Starter Scaffold

A batteries-included Next.js App Router project configured with TypeScript, Tailwind CSS, ESLint, Prettier, Husky, and lint-staged. The repository is ready for local development and production deployment on Vercel, including a simple health-check page and API endpoint.

## Features

- **Next.js App Router + TypeScript** for modern routing patterns, server components, and type safety.
- **Tailwind CSS v4** with sensible defaults for rapid UI prototyping.
- **Code quality tooling** via ESLint, Prettier, lint-staged, and Husky pre-commit hooks.
- **Editor alignment** provided by a shared `.editorconfig` and Prettier configuration.
- **Deployment ready** with a `vercel.json` configuration and documentation for Vercel setup.
- **Health monitoring** through `/health` and `/api/health` endpoints for runtime checks.

## Getting Started

### Prerequisites

- Node.js 20.x or later (matches the current Next.js 15 requirements).
- npm 10.x or later (installed with Node.js).

### Installation

```bash
npm install
```

### Local development

```bash
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000). The home page highlights the project tooling and includes quick links to the health check utilities.

### Project structure

```
app/
  api/health/route.ts    # JSON health endpoint returning { status: "ok" }
  health/page.tsx        # Human-readable health check page
  layout.tsx             # Global layout and metadata
  page.tsx               # Landing page with project overview
public/                  # Static assets
```

### Available scripts

| Script                 | Description                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Start the Next.js development server with Turbopack.             |
| `npm run build`        | Create an optimized production build.                            |
| `npm run start`        | Run the production server after building.                        |
| `npm run lint`         | Lint the project using `next lint` and the shared ESLint config. |
| `npm run lint:fix`     | Auto-fix lint issues where possible.                             |
| `npm run type-check`   | Type-check the project with the TypeScript compiler.             |
| `npm run format`       | Format the entire codebase with Prettier.                        |
| `npm run format:check` | Check formatting without writing changes.                        |
| `npm run check`        | Run linting followed by type-checking.                           |

Husky pre-commit hooks automatically run `lint-staged`, formatting and linting changed files before a commit completes.

## Environment variables

Copy the provided `.env.example` file to `.env.local` and supply the required values before running the application:

```bash
cp .env.example .env.local
```

Environment variables defined in `.env.local` are loaded automatically by Next.js. Remember to configure the same values in your Vercel project settings for production builds.

## Health checks

- Visit [`/health`](http://localhost:3000/health) for a simple status page explaining the health checks.
- Hit [`/api/health`](http://localhost:3000/api/health) (or `/healthz` thanks to `vercel.json` rewrite rules) to receive a JSON response of `{ "status": "ok" }`. This endpoint is suitable for uptime monitoring.

## Deployment on Vercel

1. Create a new Vercel project and link it to this repository.
2. Set the build command to `npm run build` and the output directory to `.next` (this is also enforced in `vercel.json`).
3. Provide any required environment variables in the Vercel dashboard under **Settings → Environment Variables**.
4. Enable the Git integration so every push to the default branch triggers a build and deployment.
5. Optional: add a production check using the `/healthz` path, which rewrites to the API health endpoint.

For manual deployments you can also install the [Vercel CLI](https://vercel.com/docs/cli) and run:

```bash
npm run build
npx vercel deploy --prebuilt
```

## Tooling notes

- **ESLint** extends `next/core-web-vitals` and `prettier` to enforce best practices without conflicting rules.
- **Prettier** is configured via `.prettierrc` and respects the root `.editorconfig` for consistent whitespace.
- **lint-staged** ensures only staged files are linted and formatted during commits, keeping commit times fast.
- **Husky** is installed automatically via the `prepare` script and runs the pre-commit hook defined in `.husky/pre-commit`.

With these tools in place, the repository is ready for collaborative development and smooth deployments.
