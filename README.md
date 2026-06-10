# M-Pesa App

A comprehensive M-Pesa payment integration application built with Node.js, Express, React, and MongoDB.

## Features

- **STK Push Payments**: Prompt users to enter M-Pesa PIN on their phones
- **Pay Bill**: Send money to business accounts
- **Buy Goods**: Purchase goods and services
- **Transaction History**: Track all transactions
- **Admin Dashboard**: Monitor payments and transactions
- **Webhook Handling**: Real-time payment callbacks
- **User Authentication**: Secure login system

## Tech Stack

### Backend
- Node.js with Express
- MongoDB for data storage
- Daraja M-Pesa API
- JWT for authentication

### Frontend
- React with Next.js
- Tailwind CSS for styling
- Axios for API calls

## Prerequisites

- Node.js (v14+)
- MongoDB
- M-Pesa Daraja API credentials
- Postman (optional, for testing)

## Installation

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your credentials
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the backend folder:

```
MONGODB_URI=mongodb://localhost:27017/mpesa-app
JWT_SECRET=your_jwt_secret
MPESA_CONSUMER_KEY=your_daraja_consumer_key
MPESA_CONSUMER_SECRET=your_daraja_consumer_secret
MPESA_PASSKEY=your_mpesa_passkey
MPESA_SHORTCODE=your_business_shortcode
MPESA_INITIATOR_NAME=your_initiator_name
MPESA_INITIATOR_PASSWORD=your_initiator_password
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Payments
- `POST /api/payments/stk-push` - Initiate STK Push
- `POST /api/payments/pay-bill` - Pay Bill
- `POST /api/payments/buy-goods` - Buy Goods
- `GET /api/payments/transactions` - Get transaction history
- `POST /api/payments/callback` - Webhook for M-Pesa callbacks

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/transactions` - All transactions
- `GET /api/admin/users` - All users

## M-Pesa Daraja Integration

The app uses the M-Pesa Daraja API for:
1. **OAuth Token Generation** - Get access tokens
2. **STK Push** - Prompt payment on user's phone
3. **Transaction Status** - Check transaction status
4. **Reverse Transactions** - Refund payments

## Payment Flow

1. User initiates payment through the app
2. Backend requests M-Pesa token
3. STK Push sent to user's phone
4. User enters M-Pesa PIN
5. M-Pesa processes payment
6. Callback webhook received
7. Transaction stored in database
8. User notified of payment status

## Security

- All API calls are encrypted over HTTPS
- Passwords hashed with bcrypt
- JWT tokens for authentication
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection

## Testing

Use the Postman collection included in the `docs/` folder to test API endpoints.

## Deployment

### Heroku

```bash
heroku create mpesa-app
heroku config:set variables from .env
git push heroku main
```

## Documentation

See `docs/` folder for:
- API documentation
- M-Pesa Daraja integration guide
- Database schema
- Deployment guide

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
