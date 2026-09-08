import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: "Register | ACRES 2026",
};

const categories = [
  {
    href: "/register/attendee",
    title: "Attendee / Delegate",
    description: "Get access to the exhibition floor and general summit sessions.",
  },
  {
    href: "/register/exhibitor",
    title: "Exhibitor",
    description: "Book a booth and showcase your company at ACRES 2026.",
  },
  {
    href: "/register/vendor",
    title: "On-Site Vendor",
    description: "Sell food, snacks, or refreshments at the venue.",
  },
];

export default function RegisterHubPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 pb-16 pt-10">
      <h1 className="text-3xl font-bold text-white">Register for ACRES 2026</h1>
      <p className="mt-2 text-indigo-200">
        12–14 November 2026 · Obi Wali International Conference Centre, Port
        Harcourt. Choose the category that applies to you.
      </p>
      <div className="mt-8 flex flex-col gap-4">
        {categories.map((c) => (
          <Link key={c.href} href={c.href}>
            <Card className="border-indigo-300/30 bg-black/60 shadow-xl shadow-indigo-500/10 backdrop-blur-lg transition-colors hover:border-indigo-300/60 hover:bg-black/70">
              <CardHeader className="flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">{c.title}</CardTitle>
                  <CardDescription className="mt-1 text-indigo-200">{c.description}</CardDescription>
                </div>
                <ArrowRight className="size-5 shrink-0 text-indigo-300" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
