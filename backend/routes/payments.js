const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const mpesaService = require('../config/mpesa');

const router = express.Router();

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.userId = decoded.id;
    next();
  });
};

// STK Push payment
router.post('/stk-push',
  verifyToken,
  body('phone').matches(/^254\d{9}$/).withMessage('Valid phone number required'),
  body('amount').isFloat({ min: 1 }).withMessage('Amount must be greater than 0'),
  body('accountReference').optional().trim(),
  body('description').optional().trim(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { phone, amount, accountReference, description } = req.body;
      const requestId = uuidv4();

      // Create transaction record
      const transaction = new Transaction({
        userId: req.userId,
        type: 'stk_push',
        amount,
        phone,
        accountReference: accountReference || 'Payment',
        description: description || 'M-Pesa STK Push',
        status: 'pending',
        requestId
      });

      await transaction.save();

      // Initiate STK Push
      const stkResponse = await mpesaService.initiateStkPush(
        phone,
        amount,
        accountReference,
        description
      );

      if (stkResponse.success) {
        transaction.checkoutRequestId = stkResponse.checkoutRequestId;
        transaction.responseCode = '0';
        transaction.responseDescription = 'Success';
        await transaction.save();

        res.json({
          message: 'STK Push initiated successfully',
          transactionId: transaction._id,
          checkoutRequestId: stkResponse.checkoutRequestId
        });
      } else {
        transaction.status = 'failed';
        transaction.responseDescription = stkResponse.error;
        await transaction.save();

        res.status(400).json({
          message: 'Failed to initiate STK Push',
          error: stkResponse.error
        });
      }
    } catch (error) {
      console.error('STK Push error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get transaction history
router.get('/transactions', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;

    let query = { userId: req.userId };
    if (status) {
      query.status = status;
    }

    const transactions = await Transaction.find(query)
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page)
      }
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// M-Pesa Callback webhook
router.post('/callback', async (req, res) => {
  try {
    const { Body } = req.body;
    const { stkCallback } = Body;

    if (!stkCallback) {
      return res.status(400).json({ message: 'Invalid callback data' });
    }

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = stkCallback;

    // Find transaction
    const transaction = await Transaction.findOne({ checkoutRequestId: CheckoutRequestID });
    
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Update transaction status
    if (ResultCode === 0) {
      // Success
      transaction.status = 'success';
      transaction.resultCode = ResultCode;
      transaction.resultDescription = ResultDesc;
      
      // Extract transaction details from callback
      if (CallbackMetadata && CallbackMetadata.Item) {
        const items = CallbackMetadata.Item;
        items.forEach(item => {
          if (item.Name === 'MpesaReceiptNumber') {
            transaction.mpesaReceiptNumber = item.Value;
          }
          if (item.Name === 'Amount') {
            transaction.amount = item.Value;
          }
          if (item.Name === 'TransactionDate') {
            transaction.completedAt = new Date(item.Value.toString());
          }
          if (item.Name === 'PhoneNumber') {
            transaction.phone = item.Value;
          }
        });
      }

      // Update user account balance
      const user = await User.findById(transaction.userId);
      if (user) {
        user.accountBalance += transaction.amount;
        await user.save();
      }
    } else {
      // Failed
      transaction.status = 'failed';
      transaction.resultCode = ResultCode;
      transaction.resultDescription = ResultDesc;
    }

    await transaction.save();

    res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
  } catch (error) {
    console.error('Callback error:', error);
    res.status(500).json({ message: 'Server error processing callback' });
  }
});

module.exports = router;
