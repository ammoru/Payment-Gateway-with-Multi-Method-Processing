import { query } from '../config/database.js';
import { generatePaymentId } from '../utils/idGenerator.js';
import { getCurrentTimestamp, sleep, getRandomDelay, getRandomSuccess } from '../utils/helpers.js';
import { PAYMENT_STATUS, SUCCESS_RATES } from '../config/constants.js';

export const createPayment = async (orderId, merchantId, amount, currency, method, vpa = null, cardNetwork = null, cardLast4 = null) => {
  const paymentId = generatePaymentId();
  const now = getCurrentTimestamp();

  const result = await query(
    `INSERT INTO payments (id, order_id, merchant_id, amount, currency, method, status, vpa, card_network, card_last4, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING *`,
    [paymentId, orderId, merchantId, amount, currency, method, PAYMENT_STATUS.PROCESSING, vpa, cardNetwork, cardLast4, now, now]
  );

  return result.rows[0];
};

export const getPaymentById = async (paymentId) => {
  const result = await query(
    'SELECT * FROM payments WHERE id = $1',
    [paymentId]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
};

export const getPaymentsByOrderId = async (orderId) => {
  const result = await query(
    'SELECT * FROM payments WHERE order_id = $1 ORDER BY created_at DESC',
    [orderId]
  );

  return result.rows;
};

export const getPaymentsByMerchantId = async (merchantId, limit = 100, offset = 0) => {
  const result = await query(
    'SELECT * FROM payments WHERE merchant_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
    [merchantId, limit, offset]
  );

  return result.rows;
};

export const updatePaymentStatus = async (paymentId, status, errorCode = null, errorDescription = null) => {
  const now = getCurrentTimestamp();

  const result = await query(
    `UPDATE payments SET status = $1, error_code = $2, error_description = $3, updated_at = $4 WHERE id = $5 RETURNING *`,
    [status, errorCode, errorDescription, now, paymentId]
  );

  return result.rows[0];
};

export const processPayment = async (payment, method) => {
  try {
    // Get test mode configuration
    const testMode = process.env.TEST_MODE === 'true';
    const testPaymentSuccess = process.env.TEST_PAYMENT_SUCCESS !== 'false';
    const testProcessingDelay = parseInt(process.env.TEST_PROCESSING_DELAY || '1000', 10);

    // Determine delay
    let delay;
    if (testMode) {
      delay = testProcessingDelay;
    } else {
      delay = getRandomDelay();
    }

    // Simulate processing delay
    await sleep(delay);

    // Determine success/failure
    let isSuccess;
    if (testMode) {
      isSuccess = testPaymentSuccess;
    } else {
      const successRate = method === 'upi' ? SUCCESS_RATES.UPI : SUCCESS_RATES.CARD;
      isSuccess = getRandomSuccess(successRate);
    }

    // Update payment status
    if (isSuccess) {
      await updatePaymentStatus(payment.id, PAYMENT_STATUS.SUCCESS);
    } else {
      const errorCode = 'PAYMENT_FAILED';
      const errorDescription = `${method.toUpperCase()} payment processing failed`;
      await updatePaymentStatus(payment.id, PAYMENT_STATUS.FAILED, errorCode, errorDescription);
    }

    return isSuccess;
  } catch (error) {
    console.error('Payment processing error:', error);
    await updatePaymentStatus(payment.id, PAYMENT_STATUS.FAILED, 'PAYMENT_FAILED', error.message);
    throw error;
  }
};

export const getMerchantStats = async (merchantId) => {
  const result = await query(
    `SELECT 
      COUNT(*) as total_transactions,
      SUM(CASE WHEN status = 'success' THEN amount ELSE 0 END) as total_amount,
      COUNT(CASE WHEN status = 'success' THEN 1 END) as successful_payments
     FROM payments 
     WHERE merchant_id = $1`,
    [merchantId]
  );

  const stats = result.rows[0];
  const totalTransactions = parseInt(stats.total_transactions || 0, 10);
  const totalAmount = parseInt(stats.total_amount || 0, 10);
  const successfulPayments = parseInt(stats.successful_payments || 0, 10);
  const successRate = totalTransactions > 0 ? Math.round((successfulPayments / totalTransactions) * 100) : 0;

  return {
    totalTransactions,
    totalAmount,
    successRate,
    successfulPayments
  };
};

export default {
  createPayment,
  getPaymentById,
  getPaymentsByOrderId,
  getPaymentsByMerchantId,
  updatePaymentStatus,
  processPayment,
  getMerchantStats
};
