"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, QrCode } from "lucide-react";

export function CheckInPanel({
  code,
  fullName,
  alreadyCheckedIn,
}: {
  code: string;
  fullName: string;
  alreadyCheckedIn: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">(
    alreadyCheckedIn ? "done" : "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch(`/api/checkin/${code}`, { method: "POST" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? "Check-in failed");
      }
      setStatus("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-green-500/15 ring-4 ring-green-500/10">
          <CheckCircle2 className="size-9 text-green-500" />
        </div>
        <p className="text-lg font-semibold text-white">{fullName}</p>
        <p className="text-sm font-medium text-green-400">Checked in</p>
        {alreadyCheckedIn && (
          <p className="text-xs text-indigo-200">
            (was already checked in before this scan)
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-indigo-500/15 ring-4 ring-indigo-500/10">
        <QrCode className="size-8 text-indigo-300" />
      </div>
      <p className="text-lg font-semibold text-white">{fullName}</p>
      <Button
        onClick={confirm}
        disabled={status === "loading"}
        size="lg"
        className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-400 hover:to-indigo-500"
      >
        {status === "loading" && <Loader2 className="animate-spin" />}
        Confirm check-in
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
