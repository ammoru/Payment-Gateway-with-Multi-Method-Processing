import { CARD_NETWORKS } from '../../config/constants.js';

export const detectCardNetwork = (cardNumber) => {
  // Remove spaces and dashes
  const cleaned = cardNumber.replace(/[\s-]/g, '');

  if (!/^\d+$/.test(cleaned)) {
    return CARD_NETWORKS.UNKNOWN;
  }

  // Visa: starts with 4
  if (cleaned.startsWith('4')) {
    return CARD_NETWORKS.VISA;
  }

  // Mastercard: starts with 51-55
  if (/^5[1-5]/.test(cleaned)) {
    return CARD_NETWORKS.MASTERCARD;
  }

  // Amex: starts with 34 or 37
  if (/^3[47]/.test(cleaned)) {
    return CARD_NETWORKS.AMEX;
  }

  // RuPay: starts with 60, 65, or 81-89
  if (/^60|^65|^8[1-9]/.test(cleaned)) {
    return CARD_NETWORKS.RUPAY;
  }

  return CARD_NETWORKS.UNKNOWN;
};

export default detectCardNetwork;
