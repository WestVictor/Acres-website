import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

// Gated by middleware (matcher includes /api/admin/:path*) — only reachable
// with a valid admin session.
const bodySchema = z.object({ paid: z.boolean() });

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("vendors")
    .update({ paid: parsed.data.paid })
    .eq("id", id);

  if (error) {
    console.error("vendor paid-status update failed", error);
    return NextResponse.json({ ok: false, error: "Could not update" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
