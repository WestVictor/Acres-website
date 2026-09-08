import Link from "next/link";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

// `dark` here activates the design system's dark-mode CSS variables (see
// globals.css) so every shadcn primitive (Card, Input, Button, ...) used
// under /register automatically resolves to the right colors — no need to
// hand-override each component.
export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark relative min-h-screen bg-black text-foreground">
      {/* Background — same treatment as the rest of the site */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-slate-900 to-black" />
      <div className="fixed inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(120,119,198,0.15),_transparent_60%)]" />
      </div>

      <div className="relative z-10">
        <header className="flex justify-center px-6 pt-10">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-full border border-indigo-300/40 bg-black/60 px-4 py-2 shadow-xl shadow-indigo-500/20 backdrop-blur-lg transition-colors hover:border-indigo-300/60"
          >
            <div className="h-9 w-9 overflow-hidden rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="ACRES logo" className="h-full w-full object-contain" />
            </div>
            <span className="font-bold tracking-wide text-indigo-100">ACRES 2026</span>
          </Link>
        </header>
        {children}
      </div>
    </div>
  );
}
