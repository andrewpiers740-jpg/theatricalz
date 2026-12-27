// lib/order.js - Payment details parser, currency formatting, and terms builder
import { REPLY, SHOP } from '@/config/site';

const UNAMBIGUOUS_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateOrderRef(prefix = REPLY.orderPrefix || 'TH') {
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += UNAMBIGUOUS_CHARS.charAt(Math.floor(Math.random() * UNAMBIGUOUS_CHARS.length));
  }
  return `${prefix}-${result}`;
}

export function money(amount) {
  const num = typeof amount === 'number' ? amount : parseFloat(amount) || 0;
  const locale = REPLY?.currency?.locale || 'en-AU';
  const symbol = REPLY?.currency?.symbol || '$';

  const formattedNumber = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);

  return `${symbol}${formattedNumber}`;
}

const KNOWN_LABELS = [
  'bsb',
  'account number',
  'account no',
  'account name',
  'acc no',
  'acc name',
  'bank',
  'sort code',
  'iban',
  'swift',
  'bic',
  'payid',
  'wallet address',
  'wallet',
  'btc address',
  'eth address',
  'usdt address',
  'network',
  'chain',
  'memo',
  'tag',
  'reference',
  'ref',
  'amount',
];

export function parsePaymentDetail(text) {
  if (!text || typeof text !== 'string') return [];

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const fields = [];
  let genericCount = 0;

  for (const line of lines) {
    // Rule 0: a bare web address (for example a card payment link) is one field, not "https" + "//..."
    if (/^https?:\/\/\S+$/i.test(line)) {
      fields.push({ label: 'Secure Payment Link', value: line });
      continue;
    }

    // Rule 1: "Label: value" with a colon
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0 && colonIdx < line.length - 1) {
      const label = line.slice(0, colonIdx).trim();
      const value = line.slice(colonIdx + 1).trim();
      if (label && value) {
        fields.push({ label, value });
        continue;
      }
    }

    // Rule 2: No colon, but starts with known label
    const lowerLine = line.toLowerCase();
    let matchedLabel = null;
    for (const kl of KNOWN_LABELS) {
      if (lowerLine.startsWith(kl + ' ') || lowerLine.startsWith(kl + '\t')) {
        matchedLabel = kl;
        break;
      }
    }

    if (matchedLabel) {
      const label = line.slice(0, matchedLabel.length).trim();
      const value = line.slice(matchedLabel.length).trim();
      if (value) {
        // Capitalize first letter of label
        const prettyLabel = label.charAt(0).toUpperCase() + label.slice(1);
        fields.push({ label: prettyLabel, value });
        continue;
      }
    }

    // Rule 3: No colon, no known label - entire line is a copyable field
    genericCount++;
    const label = genericCount === 1 ? 'Detail' : `Detail ${genericCount}`;
    fields.push({ label, value: line });
  }

  return fields;
}

// Card is offered only when the products in the order add up to SHOP.cardMin or more. Checkout and server both use this.
export function cardAvailable(subtotal) {
  return SHOP.paymentMethods.includes('card') && Number(subtotal) >= SHOP.cardMin;
}

export function findMethod(methodId) {
  const methods = REPLY.paymentMethods || [];
  return methods.find((m) => m.id === methodId) || null;
}

// The method's name for customers and staff, with the plan added on Pay in 4 orders.
// The crypto discount is for paying in full, so "10% Off" is dropped from the name on Pay in 4 orders.
export function methodLabelFor(methodId, isPayInFour = false) {
  const label = findMethod(methodId)?.label || methodId || '';
  if (!isPayInFour || methodId === 'pay-in-4') return label;
  return `Pay in 4 by ${label.replace(' — 10% Off', '')}`;
}

// A payment field that is a web address (a card payment link) is shown as a button.
export function isPaymentLink(value) {
  return /^https:\/\/[^\s/]+\.[^\s]+$/i.test(String(value || '').trim());
}

// instalment is the Pay in 4 payment being asked for (1 to 4).
export function paymentMethodParts(methodId, amountStr, ref, isPayInFour = false, instalment = 1) {
  const method = findMethod(methodId);
  if (isPayInFour) {
    const card = methodId === 'card';
    return {
      opening: instalment > 1
        ? `Payment ${instalment} of 4 for order ${ref} is now due. The amount is ${amountStr}, with no interest.`
        : `Thank you for choosing Pay in 4. Your first payment for order ${ref} is ${amountStr}. The other three payments follow every two weeks, with no interest.`,
      closing: card
        ? 'Use the secure payment link to pay by card. We send you a new link for each later payment. Never send card numbers by email or chat.'
        : `Please use your order reference ${ref} for every payment.${instalment > 1 ? '' : ' We prepare your order for dispatch once the first payment is received.'}`,
    };
  }
  const defaultOpening = `Please complete your payment of ${amountStr} for order ${ref}.`;
  const defaultClosing = `Once payment is sent, please reply with your receipt or transaction hash to dispatch your order.`;

  if (!method) {
    return { opening: defaultOpening, closing: defaultClosing };
  }

  const opening = (method.opening || defaultOpening)
    .replace(/{amount}/g, amountStr)
    .replace(/{ref}/g, ref);

  const closing = (method.closing || defaultClosing)
    .replace(/{amount}/g, amountStr)
    .replace(/{ref}/g, ref);

  return { opening, closing };
}

export function paymentTermsLines(ref) {
  const lines = [
    'This order is confirmed once payment is received — it is not yet final.',
    `Use your order number — ${ref} — as the payment reference.`,
    REPLY.dispatchLine || 'Dispatched via insured express courier with tracking and signature required.',
    'Australian tax invoice with full 10% GST breakdown provided with every dispatch.',
  ];
  return lines;
}

export function paymentTermsHtml(ref) {
  const items = paymentTermsLines(ref)
    .map((line) => `<li style="margin-bottom: 6px; color: #374151; font-size: 13px; line-height: 1.5;">${line}</li>`)
    .join('');
  return `<ul style="margin: 0; padding-left: 20px;">${items}</ul>`;
}
