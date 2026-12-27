// lib/freight.js - what freight an order pays (cart, checkout and server all use this).
// Australia: free from SHOP.freeShippingThreshold, otherwise a flat fee. Overseas: null, because the cost is
// confirmed with the customer before they pay (see config/shipping.js).
import { SHOP } from '@/config/site';
import { DEFAULT_COUNTRY } from '@/config/countries';

export function freightFor(subtotal, country = DEFAULT_COUNTRY) {
  if (country !== DEFAULT_COUNTRY) return null;
  return subtotal > 0 && subtotal < SHOP.freeShippingThreshold ? SHOP.shippingFee : 0;
}
