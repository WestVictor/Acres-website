import type { Metadata } from "next";
import { FormShell } from "@/components/forms/FormShell";
import { AttendeeForm } from "@/components/forms/AttendeeForm";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: "Attendee Registration | ACRES 2026",
};

export default function AttendeeRegistrationPage() {
  return (
    <FormShell
      title="Attendee / Delegate Registration"
      description="12–14 November 2026 · Obi Wali International Conference Centre, Port Harcourt"
    >
      <AttendeeForm />
    </FormShell>
  );
}
