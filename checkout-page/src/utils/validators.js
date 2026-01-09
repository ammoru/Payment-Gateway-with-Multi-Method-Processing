export const validateVPA = (vpa) => {
  const vpaRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
  return vpaRegex.test(vpa);
};

export const validateCardNumber = (cardNumber) => {
  const cleaned = cardNumber.replace(/[\s-]/g, '');
  if (!/^\d{13,19}$/.test(cleaned)) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

export const validateExpiry = (month, year) => {
  const m = parseInt(month, 10);
  let y = parseInt(year, 10);

  if (isNaN(m) || m < 1 || m > 12) {
    return false;
  }

  if (isNaN(y)) {
    return false;
  }

  if (year.length === 2) {
    y = 2000 + y;
  }

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  if (y > currentYear) {
    return true;
  }

  if (y === currentYear && m >= currentMonth) {
    return true;
  }

  return false;
};
