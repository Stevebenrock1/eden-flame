/**
 * Store shipping rates, agreed with Steve on 2026-12-01 (benchmarked against Lovehoney AU,
 * Adulttoymegastore, Wild Secrets, JouJou and Normal). Mirror any change in Shopify's shipping settings.
 */
export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING = 9.95;
export const EXPRESS_SHIPPING = 14.95;
export const FREE_EXPRESS_THRESHOLD = 250;

/** "$9.95" or "$100": drops the cents on whole-dollar amounts. */
export function aud(amount: number) {
  return `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

export function shippingFor(subtotal: number) {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}

/** Newsletter welcome offer: percent off a subscriber's first order (the API's WELCOME_DISCOUNT_PERCENT). */
export const WELCOME_PERCENT = 10;
