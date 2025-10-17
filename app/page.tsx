import Link from "next/link";

const features = [
  {
    title: "App Router with TypeScript",
    description:
      "Modern routing, layouts, and server components out of the box with strong typing everywhere.",
  },
  {
    title: "Linting & Formatting",
    description:
      "ESLint, Prettier, Husky, and lint-staged keep every commit consistent and production ready.",
  },
  {
    title: "Developer Experience",
    description:
      "Helpful npm scripts, EditorConfig defaults, and Tailwind CSS ensure a smooth onboarding.",
  },
  {
    title: "Deployment Ready",
    description:
      "Vercel configuration and environment variable scaffolding are ready for CI and hosting.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-20 text-foreground">
      <section className="grid gap-10 sm:grid-cols-[1.1fr_1fr] sm:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-foreground/70">
            Next.js Starter Kit
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Scaffolded for rapid product delivery.
          </h1>
          <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
            This repository provides a batteries-included Next.js App Router setup using TypeScript,
            Tailwind CSS, automated linting, and Prettier formatting so you can ship features
            faster.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:bg-foreground/90"
              href="/health"
            >
              View health check
            </Link>
            <a
              className="inline-flex items-center justify-center rounded-lg border border-foreground/20 px-5 py-3 text-sm font-medium text-foreground transition hover:border-foreground/40"
              href="https://nextjs.org/docs/app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Next.js docs
            </a>
          </div>
        </div>
        <div className="relative rounded-3xl border border-foreground/10 bg-white/60 p-8 shadow-lg backdrop-blur dark:bg-black/50">
          <pre className="overflow-x-auto text-sm leading-relaxed text-foreground/80">
            <code>{`npm install
npm run dev

# Verify the API health endpoint
curl http://localhost:3000/api/health`}</code>
          </pre>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">What&apos;s included</h2>
        <p className="mt-2 max-w-2xl text-sm text-foreground/70">
          Opinionated tooling that keeps pull requests focused on product changes while automated
          checks guard code quality.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-foreground/10 bg-white/70 p-6 shadow-sm transition hover:border-foreground/20 hover:shadow-md dark:bg-black/40"
            >
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-3 text-sm text-foreground/70">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
