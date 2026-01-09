import express from 'express';
import { getHealth } from '../controllers/healthController.js';
import { createOrderHandler, getOrderHandler, getOrderPublicHandler } from '../controllers/orderController.js';
import { createPaymentHandler, getPaymentHandler, listPaymentsHandler, getPaymentPublicHandler, createPaymentPublicHandler, getMerchantDashboardHandler } from '../controllers/paymentController.js';
import { getTestMerchantHandler } from '../controllers/testController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Health check (no auth)
router.get('/health', getHealth);

// Test endpoints (no auth)
router.get('/api/v1/test/merchant', getTestMerchantHandler);

// Public checkout endpoints (no auth)
router.get('/api/v1/orders/:order_id/public', getOrderPublicHandler);
router.post('/api/v1/payments/public', createPaymentPublicHandler);
router.get('/api/v1/payments/:payment_id/public', getPaymentPublicHandler);

// Authenticated endpoints
router.use('/api/v1', authMiddleware);

// Orders
router.post('/api/v1/orders', createOrderHandler);
router.get('/api/v1/orders/:order_id', getOrderHandler);

// Payments
router.post('/api/v1/payments', createPaymentHandler);
router.get('/api/v1/payments/:payment_id', getPaymentHandler);
router.get('/api/v1/payments', listPaymentsHandler);

// Dashboard
router.get('/api/v1/dashboard', getMerchantDashboardHandler);

export default router;
