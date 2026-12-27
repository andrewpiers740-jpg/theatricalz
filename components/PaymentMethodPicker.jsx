'use client';

import { useEffect, useId } from 'react';
import { CRYPTO_TOKENS, WALLETS, getNetworks } from '@/config/wallets';
import { SHOP } from '@/config/site';
import { money, cardAvailable } from '@/lib/order';
import { freightFor } from '@/lib/freight';
import { PAY_IN_FOUR, PAY_IN_FULL, payInFourPlan } from '@/lib/payInFour';
import PayInFourSchedule from '@/components/PayInFourSchedule';

function Choice({ name, value, checked, onSelect, title, note }) {
  return (
    <label
      className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition focus-within:ring-2 focus-within:ring-amber-500/60 ${
        checked ? 'border-amber-500 bg-amber-500/10' : 'border-slate-700 bg-slate-950 hover:border-slate-500'
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onSelect(value)} className="mt-0.5 h-4 w-4 shrink-0 accent-amber-500" />
      <span className="min-w-0">
        <span className="block text-sm font-bold text-white">{title}</span>
        {note ? <span className="block text-[11px] text-slate-400">{note}</span> : null}
      </span>
    </label>
  );
}

// Controlled payment picker used by the checkout page and the cart drawer. Two separate choices:
//   1. the plan   - pay in full, or Pay in 4
//   2. the method - bank transfer, PayID, card or crypto (all of them work with either plan)
//   pay      : { plan: 'full' | 'pay-in-4', type: 'bank-transfer' | 'payid' | 'card' | 'crypto', token: '', network: '' }
//   items    : cart items, used to work out whether Pay in 4 is available and how much each payment is
//   onChange : (nextPay) => void
//   onReady  : (token, networkId) => void  - called once a token (and network, if it has several) is chosen
export default function PaymentMethodPicker({ pay, onChange, onReady, selectClassName, country = 'Australia', items = [] }) {
  // The checkout page and the cart drawer can both be open, so each picker needs its own group names.
  const uid = useId();
  // PayID and OSKO are Australian-only; customers overseas pay by international bank transfer, card or crypto.
  const isAU = country === 'Australia';
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const freight = freightFor(subtotal, country);
  // Pay in 4 needs an Australian address and at least one product from $400.
  const plan = isAU ? payInFourPlan(items, freight) : null;
  const isPayInFour = pay.plan === PAY_IN_FOUR && !!plan;

  // Drop choices that stop being available when the address or the cart changes.
  const dropPlan = pay.plan === PAY_IN_FOUR && !plan;
  const hasCard = cardAvailable(subtotal);
  const dropMethod = (pay.type === 'payid' && !isAU) || (pay.type === 'card' && !hasCard);
  useEffect(() => {
    if (dropPlan || dropMethod) {
      onChange({ ...pay, plan: dropPlan ? PAY_IN_FULL : pay.plan, type: dropMethod ? 'bank-transfer' : pay.type });
    }
  }, [dropPlan, dropMethod]); // eslint-disable-line react-hooks/exhaustive-deps

  const tokens = CRYPTO_TOKENS.filter((t) => getNetworks(t).length > 0);
  const networks = pay.token ? getNetworks(pay.token) : [];
  const needsNetwork = networks.length > 1;
  const cls =
    selectClassName || 'w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white';

  const setPlan = (next) => onChange({ ...pay, plan: next });
  const setType = (type) => onChange({ ...pay, type, token: '', network: '' });

  const setToken = (token) => {
    const nets = token ? getNetworks(token) : [];
    if (nets.length === 1) {
      onChange({ ...pay, token, network: nets[0].id });
      onReady?.(token, nets[0].id);
    } else {
      onChange({ ...pay, token, network: '' });
    }
  };

  const setNetwork = (network) => {
    onChange({ ...pay, network });
    if (network) onReady?.(pay.token, network);
  };

  const methods = [
    { value: 'bank-transfer', title: isAU ? 'Bank Transfer (OSKO)' : 'International Bank Transfer', note: isAU ? 'BSB and account number' : 'Paid in AUD' },
    isAU ? { value: 'payid', title: 'PayID', note: 'From your banking app' } : null,
    hasCard ? { value: 'card', title: 'Pay by card', note: 'Credit or debit card' } : null,
    { value: 'crypto', title: 'Crypto', note: isPayInFour ? 'BTC, USDT, ETH and more' : `${SHOP.cryptoDiscount}% off your order` },
  ].filter(Boolean);

  const help = {
    'bank-transfer': isAU
      ? 'We email you our bank details after you place your order.'
      : 'We email you international bank transfer details (in AUD) after you place your order. Your bank may charge transfer fees.',
    payid: 'We email you our PayID after you place your order.',
    card: 'Place your order and we email you a secure payment link. You enter your card on the payment provider’s page, so never send us your card number.',
    crypto: isPayInFour
      ? 'The 10% crypto discount applies only when you pay in full.'
      : '',
  }[pay.type];

  return (
    <div className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="block text-slate-300 font-semibold mb-1">1. Pay in full or in 4?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Choice name={`${uid}-plan`} value={PAY_IN_FULL} checked={!isPayInFour} onSelect={setPlan} title="Pay in full" note="One payment" />
          {plan ? (
            <Choice name={`${uid}-plan`} value={PAY_IN_FOUR} checked={isPayInFour} onSelect={setPlan} title="Pay in 4, interest-free" note={`${money(plan.payments[0])} now, then 3 fortnightly payments`} />
          ) : null}
        </div>
        {isPayInFour ? (
          <>
            <PayInFourSchedule plan={plan} />
            <p className="text-[11px] text-slate-400">For Australian residents aged 18 or over, subject to our eligibility checks.</p>
          </>
        ) : null}
        {!plan && isAU ? <p className="text-[11px] text-slate-400">Pay in 4 is available on products from {money(SHOP.payInFourMin)}.</p> : null}
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="block text-slate-300 font-semibold mb-1">2. Payment method</legend>
        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2">
          {methods.map((m) => (
            <Choice key={m.value} name={`${uid}-method`} value={m.value} checked={pay.type === m.value} onSelect={setType} title={m.title} note={m.note} />
          ))}
        </div>
        {help ? <p className="text-[11px] text-slate-400">{help}</p> : null}
      </fieldset>

      {pay.type === 'crypto' ? (
        <div>
          <label htmlFor={`${uid}-token`} className="block text-slate-300 font-semibold mb-1">Crypto Token</label>
          <select id={`${uid}-token`} value={pay.token} onChange={(e) => setToken(e.target.value)} className={cls}>
            <option value="">Select a token…</option>
            {tokens.map((t) => (
              <option key={t} value={t}>
                {WALLETS[t].name} ({t})
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {pay.type === 'crypto' && pay.token && needsNetwork ? (
        <div>
          <label htmlFor={`${uid}-network`} className="block text-slate-300 font-semibold mb-1">Network</label>
          <select id={`${uid}-network`} value={pay.network} onChange={(e) => setNetwork(e.target.value)} className={cls}>
            <option value="">Select a network…</option>
            {networks.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
        </div>
      ) : null}
    </div>
  );
}
