// lib/payInFour.js - the one place that works out a Pay in 4 schedule (cart, checkout, server, emails, admin).
// Products priced from SHOP.payInFourMin are split into 4 equal fortnightly payments with no interest.
// Cheaper products in the same order are a one-time purchase, so they are paid in full with the first payment, as is freight.
import { SHOP } from '@/config/site';

// A payment plan, not a payment method: the customer also chooses bank transfer, PayID, card or crypto.
export const PAY_IN_FULL = 'full';
export const PAY_IN_FOUR = 'pay-in-4';
export const PAY_IN_FOUR_DUE = ['Due now', 'In 2 weeks', 'In 4 weeks', 'In 6 weeks'];

const cents = (n) => Math.round((Number(n) || 0) * 100);

// Returns { payments: [4 amounts], upfront, freight } or null when no product in the order qualifies.
// The four payments always add up to the order total exactly.
export function payInFourPlan(items, freight = 0) {
  let split = 0;
  let upfront = 0;
  for (const item of items || []) {
    const line = cents(item.price) * (item.quantity || 1);
    if (Number(item.price) >= SHOP.payInFourMin) split += line;
    else upfront += line;
  }
  if (!split) return null;
  const base = Math.floor(split / 4);
  const extra = split - base * 4;
  const payments = [0, 1, 2, 3].map((i) => (base + (i < extra ? 1 : 0) + (i === 0 ? upfront + cents(freight) : 0)) / 100);
  return { payments, upfront: upfront / 100, freight: freight || 0 };
}

// One Pay in 4 payment (1 to 4), or the whole order total on orders paid in full.
export function payInFourAmount(order, instalment = 1) {
  return order?.payInFour?.payments?.[instalment - 1] ?? order?.total;
}

// What the customer pays now. payInFour.current is the payment staff last asked for; a new order starts at the first.
export function amountDueNow(order) {
  return payInFourAmount(order, order?.payInFour?.current || 1);
}

// Row names for the four payments. The dates count from the order, so later requests show payment numbers instead.
export function payInFourLabels(plan) {
  const current = plan?.current || 1;
  return PAY_IN_FOUR_DUE.map((due, i) => (current === 1 ? due : `Payment ${i + 1}${i === current - 1 ? ' (due now)' : ''}`));
}
