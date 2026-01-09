import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../utils/formatters';
import { usePayment } from '../hooks/usePayment';
import OrderSummary from '../components/OrderSummary';
import PaymentMethods from '../components/PaymentMethods';
import UPIForm from '../components/UPIForm';
import CardForm from '../components/CardForm';
import ProcessingState from '../components/ProcessingState';
import PaymentResult from '../components/PaymentResult';
import '../styles/checkout.css';

export default function Checkout() {
  const [orderId, setOrderId] = useState(null);
  const [order, setOrder] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [state, setState] = useState('loading'); // loading, ready, processing, success, failure
  const [error, setError] = useState('');
  const [paymentId, setPaymentId] = useState(null);

  const { createPayment, checkPaymentStatus, paymentStatus } = usePayment();

  useEffect(() => {
    // Get order_id from URL query params
    const params = new URLSearchParams(window.location.search);
    const id = params.get('order_id');

    if (!id) {
      setError('Order ID not found in URL');
      setState('failure');
      return;
    }

    setOrderId(id);
    fetchOrder(id);
  }, []);

  const fetchOrder = async (id) => {
    try {
      const apiUrl = window.location.hostname === 'localhost' 
        ? 'http://localhost:8000'
        : `http://${window.location.hostname}:8000`;
      
      const response = await fetch(`${apiUrl}/api/v1/orders/${id}/public`);

      if (!response.ok) {
        throw new Error('Order not found');
      }

      const orderData = await response.json();
      setOrder(orderData);
      setState('ready');
    } catch (err) {
      setError(err.message);
      setState('failure');
    }
  };

  const handleUPISubmit = async (vpa) => {
    if (!orderId) return;

    setState('processing');
    try {
      const payment = await createPayment(orderId, 'upi', { vpa });
      setPaymentId(payment.id);

      // Start polling for payment status
      pollPaymentStatus(payment.id);
    } catch (err) {
      setError(err.error?.description || 'Payment creation failed');
      setState('failure');
    }
  };

  const handleCardSubmit = async (cardData) => {
    if (!orderId) return;

    setState('processing');
    try {
      const payment = await createPayment(orderId, 'card', { card: cardData });
      setPaymentId(payment.id);

      // Start polling for payment status
      pollPaymentStatus(payment.id);
    } catch (err) {
      setError(err.error?.description || 'Payment creation failed');
      setState('failure');
    }
  };

  const pollPaymentStatus = async (payId) => {
    const maxAttempts = 30; // 60 seconds with 2s interval
    let attempts = 0;

    const interval = setInterval(async () => {
      attempts++;

      try {
        const payment = await checkPaymentStatus(payId);

        if (payment.status === 'success') {
          clearInterval(interval);
          setState('success');
        } else if (payment.status === 'failed') {
          clearInterval(interval);
          setError(payment.error_description || 'Payment failed');
          setState('failure');
        } else if (attempts >= maxAttempts) {
          clearInterval(interval);
          setError('Payment processing timeout');
          setState('failure');
        }
      } catch (err) {
        console.error('Polling error:', err);
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setError('Failed to check payment status');
          setState('failure');
        }
      }
    }, 2000);
  };

  const handleRetry = () => {
    setSelectedMethod(null);
    setState('ready');
    setPaymentId(null);
  };

  if (state === 'loading') {
    return (
      <div className="checkout-container">
        <div data-test-id="checkout-container" className="checkout-box">
          <div className="loading-state">
            <div className="spinner"></div>
            <span>Loading checkout...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div data-test-id="checkout-container" className="checkout-box">
        {order && (
          <>
            <OrderSummary
              orderId={order.id}
              amount={order.amount}
              currency={order.currency}
            />

            {state === 'ready' && (
              <>
                <PaymentMethods
                  selectedMethod={selectedMethod}
                  onSelectMethod={setSelectedMethod}
                />

                {selectedMethod === 'upi' && (
                  <UPIForm
                    onSubmit={handleUPISubmit}
                    amount={order.amount}
                    currency={order.currency}
                  />
                )}
                {selectedMethod === 'card' && (
                  <CardForm
                    onSubmit={handleCardSubmit}
                    amount={order.amount}
                    currency={order.currency}
                  />
                )}
              </>
            )}

            {state === 'processing' && (
              <ProcessingState />
            )}

            {state === 'success' && (
              <PaymentResult
                status="success"
                paymentId={paymentId}
              />
            )}

            {state === 'failure' && (
              <PaymentResult
                status="failure"
                error={error}
                onRetry={handleRetry}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
