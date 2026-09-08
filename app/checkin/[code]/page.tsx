import { createAdminClient } from "@/lib/supabase/admin";
import { CheckInPanel } from "@/components/checkin/CheckInPanel";
import { Card, CardContent } from "@/components/ui/card";
import { XCircle } from "lucide-react";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const dynamic = "force-dynamic";

export default async function CheckInPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const supabase = createAdminClient();

  const { data: attendee } = await supabase
    .from("attendees")
    .select("full_name, checked_in_at")
    .eq("unique_code", code)
    .maybeSingle();

  return (
    <div className="dark relative flex min-h-screen items-center justify-center bg-black p-6 text-foreground">
      {/* Background — same treatment as the rest of the site */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-slate-900 to-black" />
      <div className="fixed inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-6">
        <div className="flex items-center gap-3 rounded-full border border-indigo-300/40 bg-black/60 px-4 py-2 shadow-xl shadow-indigo-500/20 backdrop-blur-lg">
          <div className="h-8 w-8 overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="ACRES logo" className="h-full w-full object-contain" />
          </div>
          <span className="text-sm font-bold tracking-wide text-indigo-100">
            Gate Check-In
          </span>
        </div>

        <Card className="w-full border-indigo-300/30 bg-black/60 shadow-2xl shadow-indigo-500/10 backdrop-blur-lg">
          <CardContent className="flex flex-col items-center gap-5 py-8">
            {attendee ? (
              <CheckInPanel
                code={code}
                fullName={attendee.full_name}
                alreadyCheckedIn={Boolean(attendee.checked_in_at)}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-center">
                <XCircle className="size-12 text-destructive" />
                <p className="font-medium text-white">Code not found</p>
                <p className="text-sm text-indigo-200">
                  Please check with the registration desk.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
