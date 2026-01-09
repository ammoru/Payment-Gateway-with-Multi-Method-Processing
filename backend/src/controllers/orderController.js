import { createOrder, getOrderById } from '../services/orderService.js';
import { ERROR_CODES, HTTP_STATUS } from '../config/constants.js';

export const createOrderHandler = async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, notes } = req.body;
    const merchantId = req.merchant.id;

    // Validate amount
    if (!amount || typeof amount !== 'number' || amount < 100) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: {
          code: ERROR_CODES.BAD_REQUEST_ERROR,
          description: 'amount must be at least 100'
        }
      });
    }

    // Create order
    const order = await createOrder(merchantId, amount, currency, receipt, notes);

    let parsedNotes = {};
    if (order.notes) {
      try {
        parsedNotes = typeof order.notes === 'string' ? JSON.parse(order.notes) : order.notes;
      } catch (e) {
        parsedNotes = {};
      }
    }

    res.status(HTTP_STATUS.CREATED).json({
      id: order.id,
      merchant_id: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: parsedNotes,
      status: order.status,
      created_at: order.created_at
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to create order'
      }
    });
  }
};

export const getOrderHandler = async (req, res) => {
  try {
    const { order_id } = req.params;
    const merchantId = req.merchant.id;

    const order = await getOrderById(order_id);

    if (!order || order.merchant_id !== merchantId) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: ERROR_CODES.NOT_FOUND_ERROR,
          description: 'Order not found'
        }
      });
    }

    let parsedNotes = {};
    if (order.notes) {
      try {
        parsedNotes = typeof order.notes === 'string' ? JSON.parse(order.notes) : order.notes;
      } catch (e) {
        parsedNotes = {};
      }
    }

    res.status(HTTP_STATUS.OK).json({
      id: order.id,
      merchant_id: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: parsedNotes,
      status: order.status,
      created_at: order.created_at,
      updated_at: order.updated_at
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to retrieve order'
      }
    });
  }
};

export const getOrderPublicHandler = async (req, res) => {
  try {
    const { order_id } = req.params;

    const order = await getOrderById(order_id);

    if (!order) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: ERROR_CODES.NOT_FOUND_ERROR,
          description: 'Order not found'
        }
      });
    }

    res.status(HTTP_STATUS.OK).json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status
    });
  } catch (error) {
    console.error('Get public order error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to retrieve order'
      }
    });
  }
};

export default {
  createOrderHandler,
  getOrderHandler,
  getOrderPublicHandler
};
