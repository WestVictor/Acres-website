import { VENDOR_PAYMENT_INFO } from "@/lib/payment-info";

export function PaymentInfoBlock() {
  return (
    <div className="rounded-lg border border-indigo-300/30 bg-indigo-500/10 p-4">
      <p className="text-sm font-semibold text-white">Payment details</p>
      <p className="mt-1 text-xs text-indigo-200">
        Send your stall fee to the account below and bring proof of payment on
        the day, or as instructed by the ACRES team.
      </p>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-indigo-200">Bank</dt>
        <dd className="font-medium text-white">{VENDOR_PAYMENT_INFO.bankName}</dd>
        <dt className="text-indigo-200">Account Name</dt>
        <dd className="font-medium text-white">{VENDOR_PAYMENT_INFO.accountName}</dd>
        <dt className="text-indigo-200">Account Number</dt>
        <dd className="font-medium text-white">{VENDOR_PAYMENT_INFO.accountNumber}</dd>
      </dl>
    </div>
  );
}
