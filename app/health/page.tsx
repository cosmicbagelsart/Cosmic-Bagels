import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Health Check",
  description: "Simple page indicating the application's health status.",
};

export default function HealthPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 py-16 text-foreground">
      <section className="w-full max-w-xl rounded-2xl border border-foreground/10 bg-white/70 p-8 shadow-md backdrop-blur dark:bg-black/50">
        <h1 className="text-3xl font-semibold">Application Health</h1>
        <p className="mt-3 text-base text-foreground/80">
          This page is connected to the API health endpoint. If you can see this message, the server
          is running and routing is functioning correctly.
        </p>
        <div className="mt-6 space-y-3">
          <p className="rounded-lg bg-emerald-500/10 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <span className="font-semibold">Status:</span> Healthy
          </p>
          <p className="text-sm text-foreground/70">
            You can also verify the API response directly at
            <a className="ml-1 font-medium underline" href="/api/health">
              /api/health
            </a>
            .
          </p>
        </div>
        <div className="mt-8">
          <Link className="text-sm font-medium text-foreground hover:underline" href="/">
            ← Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
