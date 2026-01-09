#!/bin/bash

echo "========== PAYMENT GATEWAY SYSTEM CHECK =========="
echo ""

echo "1. Checking all containers status..."
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo ""

echo "2. Testing Health Check Endpoint..."
curl -s http://localhost:8000/health | jq . 2>/dev/null || echo "Health check failed"
echo ""

echo "3. Testing Test Merchant Endpoint..."
curl -s http://localhost:8000/api/v1/test/merchant | jq . 2>/dev/null || echo "Test merchant fetch failed"
echo ""

echo "4. Creating a Test Order..."
ORDER_RESPONSE=$(curl -s -X POST http://localhost:8000/api/v1/orders \
  -H "X-Api-Key: key_test_abc123" \
  -H "X-Api-Secret: secret_test_xyz789" \
  -H "Content-Type: application/json" \
  -d '{"amount":50000,"currency":"INR","receipt":"test_001"}')

echo "$ORDER_RESPONSE" | jq . 2>/dev/null || echo "$ORDER_RESPONSE"
ORDER_ID=$(echo "$ORDER_RESPONSE" | jq -r '.id' 2>/dev/null)
echo "Order ID: $ORDER_ID"
echo ""

if [ ! -z "$ORDER_ID" ] && [ "$ORDER_ID" != "null" ]; then
  echo "5. Processing UPI Payment..."
  PAYMENT_RESPONSE=$(curl -s -X POST http://localhost:8000/api/v1/payments \
    -H "X-Api-Key: key_test_abc123" \
    -H "X-Api-Secret: secret_test_xyz789" \
    -H "Content-Type: application/json" \
    -d "{\"order_id\":\"$ORDER_ID\",\"method\":\"upi\",\"vpa\":\"user@paytm\"}")
  
  echo "$PAYMENT_RESPONSE" | jq . 2>/dev/null || echo "$PAYMENT_RESPONSE"
  PAYMENT_ID=$(echo "$PAYMENT_RESPONSE" | jq -r '.id' 2>/dev/null)
  echo "Payment ID: $PAYMENT_ID"
  echo ""
  
  echo "6. Checking Dashboard Access..."
  echo "Dashboard: http://localhost:3000"
  echo "Checkout: http://localhost:3001?order_id=$ORDER_ID"
  echo ""
  
  if [ ! -z "$PAYMENT_ID" ] && [ "$PAYMENT_ID" != "null" ]; then
    sleep 3
    echo "7. Checking Payment Status (after 3 seconds)..."
    curl -s -X GET "http://localhost:8000/api/v1/payments/$PAYMENT_ID" \
      -H "X-Api-Key: key_test_abc123" \
      -H "X-Api-Secret: secret_test_xyz789" | jq . 2>/dev/null || echo "Payment status check failed"
  fi
fi

echo ""
echo "========== CHECK COMPLETE =========="
