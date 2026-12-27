// lib/stripe.js - Server only. Creates a single-use Stripe payment link for one card payment on an order.
// Needs STRIPE_SECRET_KEY in the hosting environment. Without it, staff paste a link by hand as before.
import { payInFourAmount } from '@/lib/payInFour';
import { SITE } from '@/config/site';

const API = 'https://api.stripe.com/v1/payment_links';
const API_VERSION = '2026-12-16.endive';

export const stripeReady = () => !!process.env.STRIPE_SECRET_KEY;

// Returns { url } or { error }. It never throws, so a Stripe problem cannot stop an order from being placed.
// instalment is 1 to 4 on Pay in 4 orders and is ignored on orders paid in full.
export async function createCardLink(order, instalment = 1) {
  if (!stripeReady()) return { error: 'Stripe is not connected yet.' };
  const ref = order.ref || order.id;
  const cents = Math.round(Number(payInFourAmount(order, instalment)) * 100);
  if (!Number.isFinite(cents) || cents < 50) return { error: 'The order amount is not valid for a card payment.' };

  const name = `${SITE.name} order ${ref}${order.payInFour ? `, payment ${instalment} of 4` : ''}`;
  const body = new URLSearchParams({
    'line_items[0][price_data][currency]': 'aud',
    'line_items[0][price_data][unit_amount]': String(cents),
    'line_items[0][price_data][product_data][name]': name,
    'line_items[0][quantity]': '1',
    'payment_method_types[0]': 'card',
    'restrictions[completed_sessions][limit]': '1', // the link stops working once it has been paid
    inactive_message: `This payment link for order ${ref} has already been used. Please contact us if you need help.`,
    'metadata[order_ref]': ref,
    'payment_intent_data[description]': name,
    'payment_intent_data[metadata][order_ref]': ref,
  });

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Stripe-Version': API_VERSION,
        'Idempotency-Key': `order-${ref}-${order.payInFour ? instalment : 'full'}-${cents}`, // a repeat request returns the same link
      },
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && /^https:\/\//.test(data.url || '')) return { url: data.url };
    console.error('[stripe] Payment link failed:', res.status, data.error?.code || data.error?.type || 'unknown');
    return { error: `Stripe could not create the link (${data.error?.code || data.error?.type || res.status}).` };
  } catch (err) {
    console.error('[stripe] Payment link failed:', err?.name);
    return { error: 'Stripe did not respond.' };
  }
}
