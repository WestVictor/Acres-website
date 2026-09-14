import { NextResponse } from "next/server";
import { attendeeSchema } from "@/lib/validations";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateUniqueCode } from "@/lib/codes";
import { buildCheckInUrl, generateQrBuffer, generateQrDataUrl } from "@/lib/qrcode";
import { generateAttendeeTicketPdf } from "@/lib/pdf";
import { sendAttendeeConfirmationEmail } from "@/lib/email";

const UNIQUE_VIOLATION = "23505";

async function emailTicket({ to, fullName, uniqueCode }: { to: string; fullName: string; uniqueCode: string }) {
  const qrBuffer = await generateQrBuffer(buildCheckInUrl(uniqueCode));
  const ticketPdf = await generateAttendeeTicketPdf({ fullName, uniqueCode, qrBuffer });
  await sendAttendeeConfirmationEmail({ to, fullName, ticketPdf });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = attendeeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 }
    );
  }
  // Normalize case so "Foo@x.com" and "foo@x.com" are treated as the same
  // registrant — matches the case-sensitive unique index on attendees.email.
  const data = { ...parsed.data, email: parsed.data.email.toLowerCase() };
  const supabase = createAdminClient();

  const { data: existing } = await supabase
    .from("attendees")
    .select("id")
    .eq("email", data.email)
    .maybeSingle();

  if (existing) {
    // Already registered — don't create a second row, and don't re-send the
    // ticket either (their original email already has it).
    return NextResponse.json({ ok: true, duplicate: true });
  }

  const uniqueCode = generateUniqueCode();
  const qrDataUrl = await generateQrDataUrl(buildCheckInUrl(uniqueCode));

  const { error: insertError } = await supabase.from("attendees").insert({
    full_name: data.fullName,
    email: data.email,
    phone: data.phone,
    country_city: data.countryCity || null,
    referral_source: data.referralSource || null,
    unique_code: uniqueCode,
    qr_data_url: qrDataUrl,
  });

  if (insertError) {
    if (insertError.code === UNIQUE_VIOLATION) {
      // Lost a race with a concurrent submission for the same email — that
      // request's row won, so treat this the same as a duplicate.
      return NextResponse.json({ ok: true, duplicate: true });
    }
    console.error("attendee insert failed", insertError);
    return NextResponse.json(
      { ok: false, error: "Could not save your registration. Please try again." },
      { status: 500 }
    );
  }

  try {
    await emailTicket({ to: data.email, fullName: data.fullName, uniqueCode });
  } catch (emailError) {
    // Registration is already saved — surface a softer message rather than
    // failing the whole request over a delivery problem.
    console.error("attendee confirmation email failed", emailError);
    return NextResponse.json({ ok: true, code: uniqueCode, emailSent: false, duplicate: false });
  }

  return NextResponse.json({ ok: true, code: uniqueCode, emailSent: true, duplicate: false });
}
