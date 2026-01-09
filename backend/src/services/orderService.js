import { query } from '../config/database.js';
import { generateOrderId } from '../utils/idGenerator.js';
import { getCurrentTimestamp } from '../utils/helpers.js';

export const createOrder = async (merchantId, amount, currency = 'INR', receipt = null, notes = null) => {
  const orderId = generateOrderId();
  const now = getCurrentTimestamp();

  const result = await query(
    `INSERT INTO orders (id, merchant_id, amount, currency, receipt, notes, status, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [orderId, merchantId, amount, currency, receipt, notes ? JSON.stringify(notes) : null, 'created', now, now]
  );

  return result.rows[0];
};

export const getOrderById = async (orderId) => {
  const result = await query(
    'SELECT * FROM orders WHERE id = $1',
    [orderId]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
};

export const getOrdersByMerchantId = async (merchantId, limit = 100, offset = 0) => {
  const result = await query(
    'SELECT * FROM orders WHERE merchant_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
    [merchantId, limit, offset]
  );

  return result.rows;
};

export const updateOrderStatus = async (orderId, status) => {
  const now = getCurrentTimestamp();

  const result = await query(
    'UPDATE orders SET status = $1, updated_at = $2 WHERE id = $3 RETURNING *',
    [status, now, orderId]
  );

  return result.rows[0];
};

export default {
  createOrder,
  getOrderById,
  getOrdersByMerchantId,
  updateOrderStatus
};
