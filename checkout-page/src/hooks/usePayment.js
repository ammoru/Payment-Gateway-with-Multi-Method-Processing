import { useState, useCallback } from 'react';
import { API_BASE_URL } from '../config/api';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const createPayment = useCallback(async (orderId, method, paymentData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/payments/public`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          order_id: orderId,
          method,
          ...paymentData
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
      }

      const payment = await response.json();
      setPaymentStatus(payment);
      return payment;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const checkPaymentStatus = useCallback(async (paymentId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/payments/${paymentId}/public`);

      if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
      }

      const payment = await response.json();
      setPaymentStatus(payment);
      return payment;
    } catch (err) {
      console.error('Error checking payment status:', err);
      throw err;
    }
  }, []);

  return {
    createPayment,
    checkPaymentStatus,
    loading,
    error,
    paymentStatus,
    setPaymentStatus
  };
};

export default usePayment;
