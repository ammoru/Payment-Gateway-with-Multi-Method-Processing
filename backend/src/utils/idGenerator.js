import { ID_FORMATS } from '../config/constants.js';

const ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export const generateRandomString = (length = ID_FORMATS.ID_LENGTH) => {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += ALPHANUMERIC.charAt(Math.floor(Math.random() * ALPHANUMERIC.length));
  }
  return result;
};

export const generateOrderId = () => {
  return ID_FORMATS.ORDER_PREFIX + generateRandomString(ID_FORMATS.ID_LENGTH);
};

export const generatePaymentId = () => {
  return ID_FORMATS.PAYMENT_PREFIX + generateRandomString(ID_FORMATS.ID_LENGTH);
};

export default {
  generateOrderId,
  generatePaymentId,
  generateRandomString
};
