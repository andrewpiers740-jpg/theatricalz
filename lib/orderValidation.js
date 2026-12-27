// lib/orderValidation.js - server-side validation for orders and enquiries.
// The browser is never trusted for prices, totals, names of products or order status:
// items are looked up in the catalogue and every total is recalculated here.
import { DEFAULT_COUNTRY, isShippableCountry } from '@/config/countries';
import { PRODUCTS } from '@/config/products';
import { SHOP } from '@/config/site';
import { money, cardAvailable } from '@/lib/order';
import { freightFor } from '@/lib/freight';
import { PAY_IN_FOUR, PAY_IN_FULL, payInFourPlan } from '@/lib/payInFour';

const MAX_ITEMS = 40;
const MAX_QTY = 99;
const REF_RE = /^TH-[A-HJ-NP-Z2-9]{6}$/;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{6,30}$/;

let catalogue = null;
function getCatalogue() {
  if (!catalogue) {
    catalogue = new Map();
    for (const p of PRODUCTS) catalogue.set(p.slug, p);
  }
  return catalogue;
}

const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

// Plain text only: drop control characters, collapse odd whitespace, trim, cap length.
export function cleanText(value, max) {
  if (value == null) return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

export function isValidRef(ref) {
  return typeof ref === 'string' && REF_RE.test(ref);
}

function bad(error) {
  return { ok: false, error };
}

export function validateCustomer(raw) {
  const c = raw && typeof raw === 'object' ? raw : {};
  const customer = {
    name: cleanText(c.name, 100),
    email: cleanText(c.email, 254).toLowerCase(),
    phone: cleanText(c.phone, 30),
    address: cleanText(c.address, 200),
    city: cleanText(c.city, 80),
    state: cleanText(c.state, 60),
    postcode: cleanText(c.postcode, 16),
    country: cleanText(c.country, 60) || DEFAULT_COUNTRY,
    notes: cleanText(c.notes, 1000),
  };
  if (!customer.name) return bad('Please enter your name.');
  if (!EMAIL_RE.test(customer.email)) return bad('Please enter a valid email address.');
  if (!PHONE_RE.test(customer.phone)) return bad('Please enter a valid phone number.');
  if (!customer.address) return bad('Please enter your delivery address.');
  if (!customer.city) return bad('Please enter your city.');
  if (!customer.postcode) return bad('Please enter your postcode / ZIP code.');
  if (!isShippableCountry(customer.country)) return bad('Sorry, we cannot ship to that destination. Please see our delivery & shipping policy or contact us.');
  return { ok: true, customer };
}

// Turns whatever the browser sent into a trusted order record.
// Returns { ok: true, order, customer } or { ok: false, error }.
export function buildServerOrder(data) {
  const input = data && typeof data === 'object' ? data : {};
  const rawOrder = input.order && typeof input.order === 'object' ? input.order : {};

  const customerResult = validateCustomer(input.customer);
  if (!customerResult.ok) return customerResult;

  const rawItems = Array.isArray(rawOrder.items) ? rawOrder.items : [];
  if (!rawItems.length) return bad('Your cart is empty.');
  if (rawItems.length > MAX_ITEMS) return bad('Too many different items in one order. Please contact us for a bulk quote.');

  const cat = getCatalogue();
  const merged = new Map();
  for (const raw of rawItems) {
    const slug = cleanText(raw && raw.slug, 200);
    const qty = Math.floor(Number(raw && raw.quantity));
    if (!slug || !Number.isFinite(qty) || qty < 1) return bad('One of the items in your cart is not valid.');
    merged.set(slug, Math.min(MAX_QTY, (merged.get(slug) || 0) + qty));
  }

  const items = [];
  for (const [slug, quantity] of merged) {
    const [baseSlug, stackPart] = slug.split('--');
    const product = cat.get(baseSlug);
    if (!product) return bad('An item in your cart is no longer available. Please remove it and try again.');

    let price = product.price;
    let name = product.name;
    let sku = product.sku || '';
    if (stackPart !== undefined) {
      const stacks = Number(stackPart);
      const variant = (product.variants || []).find((v) => Number(v.stacks) === stacks);
      if (!variant) return bad('An item in your cart is no longer available. Please remove it and try again.');
      price = variant.price;
      name = `${product.name} — ${variant.label}`;
      sku = `${product.sku || product.slug}-${variant.stacks}`;
    } else if (product.variants && product.variants.length) {
      // A variant product must be ordered with a chosen size.
      return bad('Please choose a size for that product and add it to the cart again.');
    }
    if (price == null || !(Number(price) > 0)) return bad('One item needs a quote. Please use the Get a Quote button instead.');

    items.push({
      slug,
      productSlug: product.slug,
      name,
      price: round2(price),
      category: product.category,
      image: (product.images && product.images[0]) || '',
      sku,
      quantity,
    });
  }

  // The plan (pay in full or Pay in 4) and the method are separate choices. A browser still running the older
  // checkout sends Pay in 4 as the method, which always meant bank transfer or PayID.
  const sentMethod = cleanText(rawOrder.paymentMethod, 40);
  const isPayInFour = sentMethod === PAY_IN_FOUR || cleanText(rawOrder.paymentPlan, 20) === PAY_IN_FOUR;
  const paymentMethod = sentMethod === PAY_IN_FOUR ? 'bank-transfer' : sentMethod;
  if (!SHOP.paymentMethods.includes(paymentMethod)) return bad('Please choose a payment method.');
  const isCrypto = paymentMethod.startsWith('crypto-');

  const subtotal = round2(items.reduce((s, it) => s + round2(it.price * it.quantity), 0));
  if (paymentMethod === 'card' && !cardAvailable(subtotal)) return bad(`Card payment is available on orders from ${money(SHOP.cardMin)}. Please choose another payment method.`);
  const discountAmount = isCrypto && !isPayInFour ? round2((subtotal * (SHOP.cryptoDiscount || 10)) / 100) : 0;
  const freight = freightFor(subtotal, customerResult.customer.country); // null overseas: confirmed before payment
  const total = round2(subtotal - discountAmount + (freight || 0));

  const channel = rawOrder.channel === 'whatsapp' || input.channel === 'whatsapp' ? 'whatsapp' : 'email';

  const order = {
    items,
    subtotal,
    discountAmount,
    freight,
    total,
    totalFormatted: money(total),
    paymentMethod,
    paymentPlan: isPayInFour ? PAY_IN_FOUR : PAY_IN_FULL,
    channel,
    status: 'pending',
  };
  if (isPayInFour) {
    if (customerResult.customer.country !== DEFAULT_COUNTRY) return bad('Pay in 4 is available for delivery within Australia only. Please choose Pay in full.');
    const plan = payInFourPlan(items, freight || 0);
    if (!plan) return bad(`Pay in 4 is available on products from ${money(SHOP.payInFourMin)}. Please choose Pay in full.`);
    order.payInFour = plan;
  }
  if (isCrypto) {
    const net = cleanText(rawOrder.cryptoNetwork, 60);
    if (net) order.cryptoNetwork = net;
  }

  return { ok: true, order, customer: customerResult.customer, requestedRef: cleanText(rawOrder.ref || rawOrder.id, 20).toUpperCase() };
}

export function validateEnquiry(data) {
  const d = data && typeof data === 'object' ? data : {};
  const formName = d.formName === 'wholesale' ? 'wholesale' : 'contact';
  const name = cleanText(d.name, 100);
  const email = cleanText(d.email, 254).toLowerCase();
  const message = cleanText(d.message, 5000);
  if (!name || !email || !message) return bad('Name, email, and message are required.');
  if (!EMAIL_RE.test(email)) return bad('Please enter a valid email address.');
  const phone = cleanText(d.phone, 40);
  if (phone && !PHONE_RE.test(phone)) return bad('Please enter a valid phone number.');
  const subject = cleanText(d.subject, 150) || (formName === 'wholesale' ? 'Wholesale Account Application' : 'Gear Advice & Quote');
  return { ok: true, enquiry: { name, email, phone, subject, message, formName } };
}
