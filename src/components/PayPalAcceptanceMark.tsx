/* eslint-disable @next/next/no-img-element */

export default function PayPalAcceptanceMark({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <a
      href="https://www.paypal.com/webapps/mpp/paypal-popup"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Learn how PayPal works"
      className="inline-flex w-fit items-center rounded-xl border border-[#d9e4ee] bg-white px-3 py-2 shadow-sm transition hover:border-[#a9bed1]"
    >
      <img
        src="https://www.paypalobjects.com/webstatic/mktg/logo/bdg_payments_by_pp_2line.png"
        alt="Payments by PayPal"
        className={compact ? 'h-7 w-auto' : 'h-9 w-auto'}
      />
    </a>
  );
}
