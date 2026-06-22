import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-primary">Page Not Found</h2>
        <p className="text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary-light transition-colors focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
      >
        Back to Home
      </Link>
    </div>
  );
}
