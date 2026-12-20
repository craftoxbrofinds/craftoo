
/**
 * Craftoo delivery pricing rules.
 * These rates apply to parcels weighing up to 500g.
 *
 * Delivery is calculated on the product subtotal after coupon discount.
 */

export const FREE_SHIPPING_THRESHOLD = 1500

export const SHIPPING_RULES = [
  { min: 0, max: 499, charge: 69 },
  { min: 499, max: 1000, charge: 59 },
  { min: 1000, max: 1500, charge: 39 },
  { min: 1500, max: Infinity, charge: 0 },
] as const

/**
 * Returns the delivery charge based on product subtotal.
 */
export function getDeliveryCharge(subtotal: number): number {
  if (!Number.isFinite(subtotal) || subtotal < 0) {
    throw new Error('Invalid order subtotal')
  }

  if (subtotal >= 1500) return 0
  if (subtotal >= 1000) return 39
  if (subtotal >= 499) return 59

  return 69
}

/**
 * Checks whether the order qualifies for free delivery.
 */
export function hasFreeShipping(subtotal: number): boolean {
  return getDeliveryCharge(subtotal) === 0
}

/**
 * How much more the shopper needs to add to get free delivery.
 */
export function amountToFreeShipping(subtotal: number): number {
  return Math.max(
    0,
    Math.ceil((FREE_SHIPPING_THRESHOLD - subtotal) * 100) / 100
  )
}
