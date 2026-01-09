# 🚀 Quick Start Guide - Payment Gateway

## System Status: ✅ RUNNING

All services are up and running on your local machine.

---

## 🔗 Quick Links

| Service | URL | Purpose |
|---------|-----|---------|
| **Dashboard** | http://localhost:3000 | Merchant portal, API credentials, transaction history |
| **Checkout** | http://localhost:3001?order_id=xxx | Customer payment page |
| **API** | http://localhost:8000 | Backend API server |
| **Health Check** | http://localhost:8000/health | API status |

---

## 👤 Login Credentials

```
Email: test@example.com
API Key: key_test_abc123
API Secret: secret_test_xyz789
Password: Any password (not validated in Deliverable 1)
```

---

## ⚡ Quick Test (Copy & Paste)

### 1. Create an Order
```bash
curl -X POST http://localhost:8000/api/v1/orders \
  -H "X-Api-Key: key_test_abc123" \
  -H "X-Api-Secret: secret_test_xyz789" \
  -H "Content-Type: application/json" \
  -d '{"amount":50000,"currency":"INR","receipt":"test123"}'
```

**Save the `id` from response (format: `order_xxxxx`)**

### 2. Process UPI Payment
```bash
curl -X POST http://localhost:8000/api/v1/payments \
  -H "X-Api-Key: key_test_abc123" \
  -H "X-Api-Secret: secret_test_xyz789" \
  -H "Content-Type: application/json" \
  -d '{"order_id":"order_xxxxx","method":"upi","vpa":"user@paytm"}'
```

**Save the `id` from response (format: `pay_xxxxx`)**

### 3. Check Payment Status (after 10+ seconds)
```bash
curl -X GET http://localhost:8000/api/v1/payments/pay_xxxxx \
  -H "X-Api-Key: key_test_abc123" \
  -H "X-Api-Secret: secret_test_xyz789"
```

**Status will be: `success` or `failed`**

---

## 💳 Test Card Numbers

| Network | Number | Expiry | CVV |
|---------|--------|--------|-----|
| Visa | 4111111111111111 | 12/25 | 123 |
| Mastercard | 5555555555554444 | 12/25 | 123 |
| Amex | 378282246310005 | 12/25 | 123 |
| RuPay | 6011111111111117 | 12/25 | 123 |

---

## 🔄 Payment Flow

1. **Create Order** → Get `order_id`
2. **Create Payment** → Get `payment_id`
3. **Wait 5-10 seconds** (simulated processing)
4. **Check Status** → `success` (90% UPI, 95% cards) or `failed`

---

## 🌐 Web Frontend Flow

### Dashboard
1. Go to http://localhost:3000
2. Login with `test@example.com`
3. View API credentials and statistics

### Checkout
1. Create an order via API (see Quick Test above)
2. Go to http://localhost:3001?order_id=order_xxxxx
3. Select payment method (UPI or Card)
4. Enter payment details
5. Click Pay
6. Wait for processing result

---

## 🛠️ Docker Commands

```bash
# Start services
docker-compose up -d

# Check status
docker ps

# View logs
docker logs gateway_api

# Stop services
docker-compose down

# Restart services
docker-compose restart

# View all logs
docker-compose logs -f
```

---

## 📊 API Endpoints Summary

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/health` | ❌ | Health check |
| POST | `/api/v1/orders` | ✅ | Create order |
| GET | `/api/v1/orders/{id}` | ✅ | Get order details |
| POST | `/api/v1/payments` | ✅ | Process payment |
| GET | `/api/v1/payments/{id}` | ✅ | Get payment status |
| GET | `/api/v1/test/merchant` | ❌ | Get test merchant |

**Auth:** ✅ = Requires `X-Api-Key` and `X-Api-Secret` headers

---

## ✨ Features Implemented

✅ Merchant authentication with API key/secret
✅ Order creation and retrieval
✅ UPI payment processing with VPA validation
✅ Card payment processing with:
  - Luhn algorithm validation
  - Card network detection (Visa, MC, Amex, RuPay)
  - Expiry date validation
  - Last 4 digits storage only (security)
✅ Merchant dashboard with statistics
✅ Hosted checkout page
✅ Real-time payment status polling
✅ PostgreSQL database persistence
✅ Docker containerization
✅ Test mode for deterministic testing

---

## 🧪 Test Mode

To enable deterministic testing (for automated evaluation):

**In docker-compose.yml or .env:**
```env
TEST_MODE=true
TEST_PAYMENT_SUCCESS=true
TEST_PROCESSING_DELAY=1000
```

This will:
- Always succeed payments (or set to `false` to always fail)
- Use exactly 1000ms delay instead of random 5-10s
- Enable consistent, reproducible test results

---

## 📝 Important Notes

1. **Database:** PostgreSQL runs in Docker, data persists in `postgres_data` volume
2. **API Processing:** Payments process asynchronously with simulated delays
3. **Card Security:** Full card numbers and CVV are never stored in database
4. **IDs:** Order IDs start with `order_`, Payment IDs start with `pay_`
5. **Amounts:** All amounts in paise (smallest currency unit) - ₹500 = 50000

---

## 🆘 Troubleshooting

**Issue:** Services not starting
```bash
docker-compose down -v
docker-compose up -d
```

**Issue:** Database connection failed
```bash
docker logs pg_gateway
# Wait 10-15 seconds for DB to initialize
```

**Issue:** API returning 500 error
```bash
docker logs gateway_api
# Check error message and restart if needed
docker restart gateway_api
```

---

## 📞 Next Steps

1. ✅ System is running - you're ready to test!
2. Try the Quick Test above (copy & paste commands)
3. Access Dashboard at http://localhost:3000
4. Test end-to-end flow with Checkout page
5. Review logs if needed: `docker logs -f gateway_api`

---

**Everything is set up and ready to go! 🎉**
