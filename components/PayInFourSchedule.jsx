import { money } from '@/lib/order';
import { PAY_IN_FOUR_DUE } from '@/lib/payInFour';

// The four payments and when each is due.
export default function PayInFourSchedule({ plan }) {
  const extras = [
    plan.upfront > 0 ? `${money(plan.upfront)} for products under $400 (paid in full)` : '',
    plan.freight > 0 ? `${money(plan.freight)} freight` : '',
  ].filter(Boolean);
  return (
    <div className="space-y-1.5">
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {plan.payments.map((amount, i) => (
          <li key={i} className={`rounded-lg border bg-slate-950 px-2 py-1.5 text-center ${i === 0 ? 'border-amber-500/50' : 'border-slate-800'}`}>
            <span className="block text-[10px] text-slate-400">{PAY_IN_FOUR_DUE[i]}</span>
            <span className="block font-mono font-bold text-white">{money(amount)}</span>
          </li>
        ))}
      </ul>
      {extras.length ? (
        <p className="text-[11px] text-slate-400">
          The first payment includes {extras.join(' and ')}.
        </p>
      ) : null}
    </div>
  );
}
