# M-Pesa App Setup Guide

## Prerequisites
- Node.js v14 or higher
- MongoDB
- M-Pesa Daraja API credentials

## Getting M-Pesa Credentials

### 1. Register on Daraja
Visit: https://developer.safaricom.co.ke/

### 2. Create an App
- Click "Create New App"
- Fill in the app details
- Copy your Consumer Key and Consumer Secret

### 3. Get Your Business Shortcode
- Use sandbox shortcode: 174379 for testing
- Production shortcode provided by Safaricom

### 4. Generate Initiator Password
- Generate base64 encoded password for initiator
- Use your initiator name provided by Safaricom

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```
MONGODB_URI=mongodb://localhost:27017/mpesa-app
JWT_SECRET=your_secret_key_change_this
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=174379
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Run Backend
```bash
npm run dev
```

Server runs on: http://localhost:5000

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
```

Make sure it points to your backend:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Run Frontend
```bash
npm run dev
```

App runs on: http://localhost:3000

## Testing

### 1. Register a User
- Go to http://localhost:3000/register
- Fill in the form with test data
- Phone must be in format: 254XXXXXXXXX

### 2. Initiate STK Push
- After login, click "Send Payment"
- Enter phone number and amount
- On sandbox, you'll get a simulated PIN prompt

### 3. Check Transactions
- View all transactions in dashboard
- See payment status updates

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env

### M-Pesa Token Error
- Verify Consumer Key and Secret
- Check API credentials on Daraja

### CORS Error
- Ensure frontend URL is in CORS whitelist
- Check FRONTEND_URL in backend .env

## Deployment

### Heroku
```bash
heroku create mpesa-app
heroku addons:create mongolab:sandbox
heroku config:set MPESA_CONSUMER_KEY=your_key
heroku config:set MPESA_CONSUMER_SECRET=your_secret
git push heroku main
```

### AWS
- Use EC2 for backend
- Use S3 + CloudFront for frontend
- Use RDS for MongoDB

### DigitalOcean
- Use Droplet for backend
- Use App Platform for frontend
- Use Managed Database for MongoDB
