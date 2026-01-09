# Payment Gateway - Multi-Method Processing with Hosted Checkout

A complete payment gateway system supporting UPI and Card payments with merchant API, dashboard, and hosted checkout page.

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React 18 + Vite
- **Database**: PostgreSQL 15
- **Deployment**: Docker & Docker Compose

## Features

✅ Merchant authentication with API key and secret
✅ Order creation and management API
✅ Multi-method payment processing (UPI & Card)
✅ Card validation using Luhn algorithm
✅ Card network detection (Visa, Mastercard, Amex, RuPay)
✅ VPA validation for UPI payments
✅ Merchant dashboard with API credentials
✅ Transaction history and statistics
✅ Hosted checkout page
✅ Asynchronous payment processing simulation
✅ Docker containerization

## Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Git

### Installation & Running

1. **Clone the repository**
```bash
git clone https://github.com/ammoru/Payment-Gateway-with-Multi-Method-Processing.git
cd payment-gateway
```

2. **Copy environment file**
```bash
cp .env.example .env
```

3. **Start all services**
```bash
docker-compose up -d
```

4. **Access the application**
- Dashboard: http://localhost:3000
- Checkout: http://localhost:3001
- API: http://localhost:8000
- Health Check: http://localhost:8000/health

### Login Credentials

- Email: `test@example.com`
- API Key: `key_test_abc123`
- API Secret: `secret_test_xyz789`

## API Documentation

### Health Check
```
GET /health
```

Returns server and database health status.

### Create Order
```
POST /api/v1/orders
Headers:
  X-Api-Key: key_test_abc123
  X-Api-Secret: secret_test_xyz789

Body:
{
  "amount": 50000,
  "currency": "INR",
  "receipt": "receipt_123",
  "notes": {}
}
```

### Process Payment (UPI)
```
POST /api/v1/payments
Headers:
  X-Api-Key: key_test_abc123
  X-Api-Secret: secret_test_xyz789

Body:
{
  "order_id": "order_NXhj67fGH2jk9mPq",
  "method": "upi",
  "vpa": "user@paytm"
}
```

### Process Payment (Card)
```
POST /api/v1/payments
Headers:
  X-Api-Key: key_test_abc123
  X-Api-Secret: secret_test_xyz789

Body:
{
  "order_id": "order_NXhj67fGH2jk9mPq",
  "method": "card",
  "card": {
    "number": "4111111111111111",
    "expiry_month": "12",
    "expiry_year": "2025",
    "cvv": "123",
    "holder_name": "John Doe"
  }
}
```

### Get Order
```
GET /api/v1/orders/{order_id}
Headers:
  X-Api-Key: key_test_abc123
  X-Api-Secret: secret_test_xyz789
```

### Get Payment Status
```
GET /api/v1/payments/{payment_id}
Headers:
  X-Api-Key: key_test_abc123
  X-Api-Secret: secret_test_xyz789
```

### Public Endpoints (Checkout)
```
GET /api/v1/orders/{order_id}/public
POST /api/v1/payments/public
GET /api/v1/payments/{payment_id}/public
```

## Payment Validation

### Luhn Algorithm (Card Validation)
All card numbers are validated using the Luhn algorithm before processing.

### Card Network Detection
- **Visa**: Starts with 4
- **Mastercard**: Starts with 51-55
- **Amex**: Starts with 34 or 37
- **RuPay**: Starts with 60, 65, or 81-89

### VPA Validation
UPI Virtual Payment Addresses must match: `^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$`

Example: `user@paytm`, `john.doe@okhdfcbank`

### Expiry Validation
Card expiry dates are validated to ensure they haven't passed. Both 2-digit (YY) and 4-digit (YYYY) year formats are supported.

## Payment Processing

- **UPI Success Rate**: 90%
- **Card Success Rate**: 95%
- **Processing Delay**: 5-10 seconds (simulated)

## Test Cards

For testing card payments:
- **Visa**: 4111111111111111
- **Mastercard**: 5555555555554444
- **Amex**: 378282246310005
- **RuPay**: 6011111111111117

All require CVV: 123 (or any 3 digits) and a future expiry date.

## File Structure

```
payment-gateway/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Authentication & error handling
│   │   ├── utils/          # Validators and helpers
│   │   ├── config/         # Configuration
│   │   └── db/             # Database schema
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/          # React pages
│   │   ├── components/     # Reusable components
│   │   ├── hooks/          # Custom hooks
│   │   └── styles/         # CSS files
│   ├── package.json
│   └── Dockerfile
├── checkout-page/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── styles/
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## Environment Configuration

See `.env.example` for all available configuration options:

```env
# Database
DATABASE_URL=postgresql://gateway_user:gateway_pass@postgres:5432/payment_gateway

# Server
PORT=8000
NODE_ENV=development

# Test Mode (for deterministic testing)
TEST_MODE=false
TEST_PAYMENT_SUCCESS=true
TEST_PROCESSING_DELAY=1000

# Payment Rates
UPI_SUCCESS_RATE=0.90
CARD_SUCCESS_RATE=0.95
PROCESSING_DELAY_MIN=5000
PROCESSING_DELAY_MAX=10000
```

## Development

### Backend Development
```bash
cd backend
npm install
npm run dev
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### Checkout Page Development
```bash
cd checkout-page
npm install
npm run dev
```

## Testing

### Health Check
```bash
curl http://localhost:8000/health
```

### Create Test Order
```bash
curl -X POST http://localhost:8000/api/v1/orders \
  -H "X-Api-Key: key_test_abc123" \
  -H "X-Api-Secret: secret_test_xyz789" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50000,
    "currency": "INR",
    "receipt": "receipt_123"
  }'
```

### Process UPI Payment
```bash
curl -X POST http://localhost:8000/api/v1/payments \
  -H "X-Api-Key: key_test_abc123" \
  -H "X-Api-Secret: secret_test_xyz789" \
  -H "Content-Type: application/json" \
  -d '{
    "order_id": "order_NXhj67fGH2jk9mPq",
    "method": "upi",
    "vpa": "user@paytm"
  }'
```

## Database Schema

### Merchants Table
- `id` (UUID, primary key)
- `name`, `email`, `api_key`, `api_secret`
- `webhook_url`, `is_active`
- `created_at`, `updated_at`

### Orders Table
- `id` (string, format: order_xxxxx)
- `merchant_id` (foreign key)
- `amount`, `currency`, `receipt`
- `notes` (JSON), `status`
- `created_at`, `updated_at`

### Payments Table
- `id` (string, format: pay_xxxxx)
- `order_id`, `merchant_id` (foreign keys)
- `amount`, `currency`, `method`
- `status`, `vpa`, `card_network`, `card_last4`
- `error_code`, `error_description`
- `created_at`, `updated_at`

## Security Notes

- Never store full card numbers or CVV in the database
- Always validate API credentials for protected endpoints
- Use HTTPS in production
- Implement rate limiting for public endpoints
- Validate all user inputs
- Use environment variables for sensitive configuration

## Stopping Services

```bash
docker-compose down
```

To remove all data:
```bash
docker-compose down -v
```

## Troubleshooting

### Database Connection Issues
```bash
# Check database logs
docker-compose logs postgres

# Verify database connectivity
docker-compose exec postgres psql -U gateway_user -d payment_gateway -c "SELECT 1"
```

### API Issues
```bash
# Check API logs
docker-compose logs api

# Test API health
curl http://localhost:8000/health
```

### Frontend Issues
```bash
# Check frontend logs
docker-compose logs dashboard
docker-compose logs checkout
```

## License

MIT

## Support

For issues, please create a GitHub issue or contact the development team.

---

**Made with ❤️ for Fintech**
