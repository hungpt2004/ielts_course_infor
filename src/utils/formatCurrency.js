/**
 * Format a numeric VND amount to Vietnamese currency string.
 * @param {number} amount
 * @returns {string}
 */
export function formatVnd(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return '0 VNĐ';
  }
  return `${new Intl.NumberFormat('vi-VN').format(amount)} VNĐ`;
}

/**
 * Calculate final tuition after applying eligible discount (max 1 discount).
 * @param {number} basePrice
 * @param {string} discountType
 * @param {number} discountAmount
 * @returns {{ originalPrice: number, discount: number, finalPrice: number, installmentFirst: number, installmentSecond: number }}
 */
export function calculateTuitionSummary(
  basePrice,
  discountType = 'none',
  discountAmount = 200000
) {
  const safeBasePrice = typeof basePrice === 'number' && basePrice > 0 ? basePrice : 0;
  const hasDiscount = discountType === 'full_payment' || discountType === 'referral';
  const appliedDiscount = hasDiscount ? Math.min(discountAmount, safeBasePrice) : 0;
  const finalPrice = Math.max(0, safeBasePrice - appliedDiscount);
  const installmentFirst = Math.ceil(finalPrice / 2);
  const installmentSecond = finalPrice - installmentFirst;

  return {
    originalPrice: safeBasePrice,
    discount: appliedDiscount,
    finalPrice,
    installmentFirst,
    installmentSecond,
  };
}
