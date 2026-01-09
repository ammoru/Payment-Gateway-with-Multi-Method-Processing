export const validateExpiry = (expiryMonth, expiryYear) => {
  try {
    // Parse month (must be 1-12)
    const month = parseInt(expiryMonth, 10);
    if (isNaN(month) || month < 1 || month > 12) {
      return false;
    }

    // Parse year
    let year = parseInt(expiryYear, 10);
    if (isNaN(year)) {
      return false;
    }

    // Handle 2-digit year (e.g., "25" = 2025)
    if (expiryYear.length === 2) {
      year = 2000 + year;
    }

    // Get current date
    const now = new Date();
    const currentMonth = now.getMonth() + 1; // getMonth() returns 0-11
    const currentYear = now.getFullYear();

    // Compare expiry with current date
    // Card is valid if: year > currentYear OR (year === currentYear AND month >= currentMonth)
    if (year > currentYear) {
      return true;
    }

    if (year === currentYear && month >= currentMonth) {
      return true;
    }

    return false;
  } catch (error) {
    return false;
  }
};

export default validateExpiry;
