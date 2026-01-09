import { createPayment, getPaymentById, processPayment, getMerchantStats, getPaymentsByMerchantId } from '../services/paymentService.js';
import { getOrderById } from '../services/orderService.js';
import { validateVPA } from '../utils/validators/vpaValidator.js';
import { validateCardNumber } from '../utils/validators/luhnValidator.js';
import { detectCardNetwork } from '../utils/validators/cardValidator.js';
import { validateExpiry } from '../utils/validators/expiryValidator.js';
import { ERROR_CODES, HTTP_STATUS, PAYMENT_METHODS } from '../config/constants.js';

export const createPaymentHandler = async (req, res) => {
  try {
    const { order_id, method, vpa, card } = req.body;
    const merchantId = req.merchant.id;

    // Validate order exists and belongs to merchant
    const order = await getOrderById(order_id);
    if (!order || order.merchant_id !== merchantId) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: ERROR_CODES.NOT_FOUND_ERROR,
          description: 'Order not found'
        }
      });
    }

    let paymentData = {
      orderId: order.id,
      merchantId: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      method
    };

    // Validate payment method
    if (method === PAYMENT_METHODS.UPI) {
      if (!vpa) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_VPA,
            description: 'VPA is required for UPI payments'
          }
        });
      }

      if (!validateVPA(vpa)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_VPA,
            description: 'Invalid VPA format'
          }
        });
      }

      paymentData.vpa = vpa;
    } else if (method === PAYMENT_METHODS.CARD) {
      if (!card || !card.number || !card.expiry_month || !card.expiry_year || !card.cvv || !card.holder_name) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_CARD,
            description: 'Missing required card fields'
          }
        });
      }

      // Validate card number with Luhn
      if (!validateCardNumber(card.number)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_CARD,
            description: 'Invalid card number'
          }
        });
      }

      // Validate expiry
      if (!validateExpiry(card.expiry_month, card.expiry_year)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.EXPIRED_CARD,
            description: 'Card has expired'
          }
        });
      }

      // Detect card network
      const cardNetwork = detectCardNetwork(card.number);
      const cardLast4 = card.number.slice(-4);

      paymentData.cardNetwork = cardNetwork;
      paymentData.cardLast4 = cardLast4;
    } else {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: {
          code: ERROR_CODES.BAD_REQUEST_ERROR,
          description: 'Invalid payment method'
        }
      });
    }

    // Create payment
    const payment = await createPayment(
      paymentData.orderId,
      paymentData.merchantId,
      paymentData.amount,
      paymentData.currency,
      paymentData.method,
      paymentData.vpa || null,
      paymentData.cardNetwork || null,
      paymentData.cardLast4 || null
    );

    // Process payment asynchronously (fire and forget for synchronous endpoint)
    processPayment(payment, method).catch(err => {
      console.error('Background payment processing error:', err);
    });

    // Return immediate response
    const responseData = {
      id: payment.id,
      order_id: payment.order_id,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      status: payment.status,
      created_at: payment.created_at
    };

    if (payment.vpa) {
      responseData.vpa = payment.vpa;
    }

    if (payment.card_network) {
      responseData.card_network = payment.card_network;
      responseData.card_last4 = payment.card_last4;
    }

    res.status(HTTP_STATUS.CREATED).json(responseData);
  } catch (error) {
    console.error('Create payment error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to create payment'
      }
    });
  }
};

export const getPaymentHandler = async (req, res) => {
  try {
    const { payment_id } = req.params;
    const merchantId = req.merchant.id;

    const payment = await getPaymentById(payment_id);

    if (!payment || payment.merchant_id !== merchantId) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: ERROR_CODES.NOT_FOUND_ERROR,
          description: 'Payment not found'
        }
      });
    }

    const responseData = {
      id: payment.id,
      order_id: payment.order_id,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      status: payment.status,
      created_at: payment.created_at,
      updated_at: payment.updated_at
    };

    if (payment.vpa) {
      responseData.vpa = payment.vpa;
    }

    if (payment.card_network) {
      responseData.card_network = payment.card_network;
      responseData.card_last4 = payment.card_last4;
    }

    if (payment.error_code) {
      responseData.error_code = payment.error_code;
      responseData.error_description = payment.error_description;
    }

    res.status(HTTP_STATUS.OK).json(responseData);
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to retrieve payment'
      }
    });
  }
};

export const listPaymentsHandler = async (req, res) => {
  try {
    const merchantId = req.merchant.id;
    const limit = parseInt(req.query.limit || '100', 10);
    const offset = parseInt(req.query.offset || '0', 10);

    const payments = await getPaymentsByMerchantId(merchantId, limit, offset);

    res.status(HTTP_STATUS.OK).json({ payments });
  } catch (error) {
    console.error('List payments error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to list payments'
      }
    });
  }
};

export const getPaymentPublicHandler = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const payment = await getPaymentById(payment_id);

    if (!payment) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: ERROR_CODES.NOT_FOUND_ERROR,
          description: 'Payment not found'
        }
      });
    }

    const responseData = {
      id: payment.id,
      status: payment.status,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      created_at: payment.created_at,
      updated_at: payment.updated_at
    };

    if (payment.vpa) {
      responseData.vpa = payment.vpa;
    }

    if (payment.card_network) {
      responseData.card_network = payment.card_network;
      responseData.card_last4 = payment.card_last4;
    }

    res.status(HTTP_STATUS.OK).json(responseData);
  } catch (error) {
    console.error('Get public payment error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to retrieve payment'
      }
    });
  }
};

export const createPaymentPublicHandler = async (req, res) => {
  try {
    const { order_id, method, vpa, card } = req.body;

    // Validate order exists
    const order = await getOrderById(order_id);
    if (!order) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: ERROR_CODES.NOT_FOUND_ERROR,
          description: 'Order not found'
        }
      });
    }

    let paymentData = {
      orderId: order.id,
      merchantId: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      method
    };

    // Validate payment method (same as authenticated endpoint)
    if (method === PAYMENT_METHODS.UPI) {
      if (!vpa || !validateVPA(vpa)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_VPA,
            description: 'Invalid VPA format'
          }
        });
      }
      paymentData.vpa = vpa;
    } else if (method === PAYMENT_METHODS.CARD) {
      if (!card || !card.number || !card.expiry_month || !card.expiry_year || !card.cvv || !card.holder_name) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_CARD,
            description: 'Missing required card fields'
          }
        });
      }

      if (!validateCardNumber(card.number)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.INVALID_CARD,
            description: 'Invalid card number'
          }
        });
      }

      if (!validateExpiry(card.expiry_month, card.expiry_year)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          error: {
            code: ERROR_CODES.EXPIRED_CARD,
            description: 'Card has expired'
          }
        });
      }

      const cardNetwork = detectCardNetwork(card.number);
      const cardLast4 = card.number.slice(-4);

      paymentData.cardNetwork = cardNetwork;
      paymentData.cardLast4 = cardLast4;
    } else {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: {
          code: ERROR_CODES.BAD_REQUEST_ERROR,
          description: 'Invalid payment method'
        }
      });
    }

    // Create payment
    const payment = await createPayment(
      paymentData.orderId,
      paymentData.merchantId,
      paymentData.amount,
      paymentData.currency,
      paymentData.method,
      paymentData.vpa || null,
      paymentData.cardNetwork || null,
      paymentData.cardLast4 || null
    );

    // Process payment asynchronously
    processPayment(payment, method).catch(err => {
      console.error('Background payment processing error:', err);
    });

    const responseData = {
      id: payment.id,
      order_id: payment.order_id,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
      status: payment.status,
      created_at: payment.created_at
    };

    if (payment.vpa) {
      responseData.vpa = payment.vpa;
    }

    if (payment.card_network) {
      responseData.card_network = payment.card_network;
      responseData.card_last4 = payment.card_last4;
    }

    res.status(HTTP_STATUS.CREATED).json(responseData);
  } catch (error) {
    console.error('Create public payment error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to create payment'
      }
    });
  }
};

export const getMerchantDashboardHandler = async (req, res) => {
  try {
    const merchantId = req.merchant.id;
    const stats = await getMerchantStats(merchantId);

    res.status(HTTP_STATUS.OK).json({
      api_key: req.merchant.api_key,
      api_secret: req.merchant.api_secret,
      ...stats
    });
  } catch (error) {
    console.error('Get merchant dashboard error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to retrieve dashboard data'
      }
    });
  }
};

export default {
  createPaymentHandler,
  getPaymentHandler,
  listPaymentsHandler,
  getPaymentPublicHandler,
  createPaymentPublicHandler,
  getMerchantDashboardHandler
};
