import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs text-primary">404</p>
      <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        This profile is not in our portfolio.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        The subsidiary or page you requested may have been renamed or removed inside Content Studio.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-xs font-semibold tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Return to Halstead Group
      </Link>
    </main>
  );
}
