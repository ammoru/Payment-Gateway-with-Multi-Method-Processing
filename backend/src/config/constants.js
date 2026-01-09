export const PAYMENT_METHODS = {
  UPI: 'upi',
  CARD: 'card'
};

export const PAYMENT_STATUS = {
  CREATED: 'created',
  PROCESSING: 'processing',
  SUCCESS: 'success',
  FAILED: 'failed'
};

export const ORDER_STATUS = {
  CREATED: 'created',
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const CARD_NETWORKS = {
  VISA: 'visa',
  MASTERCARD: 'mastercard',
  AMEX: 'amex',
  RUPAY: 'rupay',
  UNKNOWN: 'unknown'
};

export const ERROR_CODES = {
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  BAD_REQUEST_ERROR: 'BAD_REQUEST_ERROR',
  NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  INVALID_VPA: 'INVALID_VPA',
  INVALID_CARD: 'INVALID_CARD',
  EXPIRED_CARD: 'EXPIRED_CARD',
  INSUFFICIENT_REFUND_AMOUNT: 'INSUFFICIENT_REFUND_AMOUNT'
};

export const ID_FORMATS = {
  ORDER_PREFIX: 'order_',
  PAYMENT_PREFIX: 'pay_',
  ID_LENGTH: 16
};

export const SUCCESS_RATES = {
  UPI: 0.90,
  CARD: 0.95
};

export const PROCESSING_DELAYS = {
  MIN: 5000,
  MAX: 10000
};

export const TEST_MERCHANT = {
  ID: '550e8400-e29b-41d4-a716-446655440000',
  NAME: 'Test Merchant',
  EMAIL: 'test@example.com',
  API_KEY: 'key_test_abc123',
  API_SECRET: 'secret_test_xyz789'
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_ERROR: 500
};
