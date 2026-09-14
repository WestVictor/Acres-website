"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";

export function VendorPaidToggle({ vendorId, initialPaid }: { vendorId: string; initialPaid: boolean }) {
  const [paid, setPaid] = useState(initialPaid);
  const [saving, setSaving] = useState(false);

  async function toggle(next: boolean) {
    setPaid(next); // optimistic
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/vendors/${vendorId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paid: next }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setPaid(!next); // revert on failure
    } finally {
      setSaving(false);
    }
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox
        checked={paid}
        onCheckedChange={(checked) => toggle(checked === true)}
        disabled={saving}
      />
      {saving ? (
        <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
      ) : (
        <span className={paid ? "text-green-600 font-medium" : "text-muted-foreground"}>
          {paid ? "Paid" : "Unpaid"}
        </span>
      )}
    </label>
  );
}
