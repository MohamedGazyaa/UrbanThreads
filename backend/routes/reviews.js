const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Submit a review and award loyalty points via a manual transaction.
// Body: { customerId, points, transactionId, transactionTime, description }
// transactionId should be a unique ID for this review (e.g. "review_<reviewId>")
router.post('/', async (req, res) => {
  try {
    const { customerId, points, transactionId, transactionTime, description } = req.body;
    const { data } = await gameball.post('/transactions/manual', {
      customerId,
      transactionId,
      transactionTime: transactionTime ?? new Date().toISOString(),
      points,
      description: description ?? 'Points awarded for submitting a review',
    });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
