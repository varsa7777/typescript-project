/**
 * Checks whether an email address is well-formatted.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  if (typeof email !== "string" || /\s/.test(email)) {
    return false;
  }

  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) {
    return false;
  }

  const domainParts = email.slice(atIndex + 1).split(".");
  return domainParts.length >= 2 && domainParts.every((part) => part.length > 0);
}

/**
 * Checks whether the shop is currently open.
 * The shop is open Monday–Saturday, 09:00–18:00.
 * @param {Date} date
 * @returns {boolean}
 */
export function isShopOpen(date) {
  const day = date.getDay();
  const hour = date.getHours();

  return day >= 1 && day <= 6 && hour >= 9 && hour < 18;
}

/**
 * Validates an array of orders.
 * Rules:
 *   - Must be a non-empty array
 *   - No more than 20 orders at once
 *   - Each order must have a non-empty string `item`
 *   - Each order must have a `quantity` that is a positive integer
 *   - No single order quantity may exceed 50
 *
 * @param {Array<{ item: string, quantity: number }>} orders
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateOrders(orders) {
  if (!Array.isArray(orders) || orders.length === 0) {
    return { valid: false, errors: ["Orders must be a non-empty array"] };
  }

  const errors = [];

  if (orders.length > 20) {
    errors.push("Orders must not exceed 20 orders");
  }

  orders.forEach((order, index) => {
    if (typeof order?.item !== "string" || order.item.trim().length === 0) {
      errors.push(`Order at index ${index}: item must be a non-empty string`);
    }

    const quantity = order?.quantity;

    if (!Number.isInteger(quantity) || quantity <= 0) {
      errors.push(`Order at index ${index}: quantity must be a positive integer`);
    }

    if (typeof quantity === "number" && quantity > 50) {
      errors.push(`Order at index ${index}: quantity must not exceed 50`);
    }
  });

  return { valid: errors.length === 0, errors };
}