const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Track a completed order/payment in Gameball.
// This triggers reward rules (cashback, tier progress, etc.).
// Body: { playerUniqueId, transactionId, transactionTime, amount, ... }
router.post('/', async (req, res) => {
  try {
    const { data } = await gameball.post('/payments', req.body);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// Get all Gameball transactions associated with an order (by transactionId).
// Query: ?customerId=<id> — required by Gameball to scope the lookup
router.get('/:orderId/transactions', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { customerId } = req.query;
    const { data } = await gameball.get('/transactions/customer-view', {
      params: {
        customerId,
        // Gameball uses transactionId to reference the order ID passed during payment tracking
        startAfter: undefined,
        limit: 50,
      },
    });
    // Filter to transactions that match this orderId
    const transactions = Array.isArray(data?.transactions)
      ? data.transactions.filter((t) => t.transactionId === orderId)
      : data;
    res.json(transactions);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
