# M-Pesa App API Documentation

## Authentication Endpoints

### Register User
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "254712345678",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "254712345678"
  }
}
```

### Login User
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Profile
**GET** `/api/auth/profile`

**Headers:**
```
Authorization: Bearer jwt_token_here
```

## Payment Endpoints

### Initiate STK Push
**POST** `/api/payments/stk-push`

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Request Body:**
```json
{
  "phone": "254712345678",
  "amount": 100,
  "accountReference": "Order123",
  "description": "Payment for order"
}
```

**Response:**
```json
{
  "message": "STK Push initiated successfully",
  "transactionId": "transaction_id",
  "checkoutRequestId": "checkout_request_id"
}
```

### Get Transaction History
**GET** `/api/payments/transactions?page=1&limit=10&status=success`

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Results per page (default: 10)
- `status`: Filter by status (pending, success, failed)

### Webhook Callback
**POST** `/api/payments/callback`

M-Pesa will send payment confirmation to this endpoint

## Admin Endpoints

### Dashboard Statistics
**GET** `/api/admin/dashboard`

**Headers:**
```
Authorization: Bearer admin_jwt_token
```

### Get All Transactions
**GET** `/api/admin/transactions?page=1&limit=20&status=success`

### Get All Users
**GET** `/api/admin/users?page=1&limit=20`

## Error Responses

### Validation Error
```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email"
    }
  ]
}
```

### Authentication Error
```json
{
  "message": "Invalid token"
}
```

### Server Error
```json
{
  "message": "Server error message"
}
```
