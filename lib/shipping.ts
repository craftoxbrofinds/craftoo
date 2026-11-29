/**
 * Orders whose product subtotal (before any coupon) reaches the threshold have no delivery
 * charge. Below that, the team adds the delivery charge to the final bill on WhatsApp.
 */
export const FREE_SHIPPING_THRESHOLD = 1000

/** `subtotal` is the product subtotal before any coupon discount. */
export function hasFreeShipping(subtotal: number): boolean {
  return subtotal >= FREE_SHIPPING_THRESHOLD
}

/** How much more the shopper needs to add to reach the delivery-charge threshold. */
export function amountToFreeShipping(subtotal: number): number {
  return Math.max(0, Math.ceil((FREE_SHIPPING_THRESHOLD - subtotal) * 100) / 100)
}
