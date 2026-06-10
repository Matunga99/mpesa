const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['stk_push', 'pay_bill', 'buy_goods', 'withdrawal'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  accountReference: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending'
  },
  mpesaTransactionId: {
    type: String,
    default: null
  },
  mpesaReceiptNumber: {
    type: String,
    default: null
  },
  requestId: {
    type: String,
    unique: true
  },
  checkoutRequestId: {
    type: String,
    default: null
  },
  responseCode: {
    type: String,
    default: null
  },
  responseDescription: {
    type: String,
    default: null
  },
  resultCode: {
    type: String,
    default: null
  },
  resultDescription: {
    type: String,
    default: null
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  completedAt: {
    type: Date,
    default: null
  }
});

// Index for faster queries
transactionSchema.index({ userId: 1, timestamp: -1 });
transactionSchema.index({ status: 1 });
transactionSchema.index({ mpesaTransactionId: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
