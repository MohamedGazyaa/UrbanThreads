const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Hold (reserve) points during checkout to prevent double-spending.
// Body: { customerId, transactionTime, email, mobile, pointsToHold }
// ignoreOTP is always forced to true server-side.
router.post('/hold-points', async (req, res) => {
  try {
    const { customerId, transactionTime, email, mobile, pointsToHold } = req.body;
    const { data } = await gameball.post('/transactions/hold', {
      customerId,
      transactionTime,
      email,
      mobile,
      ignoreOTP: true,
      pointsToHold,
    });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// Release a previously held points reservation (e.g. user goes back to cart).
router.delete('/hold-points/:holdReferenceId', async (req, res) => {
  try {
    const { holdReferenceId } = req.params;
    const { data } = await gameball.delete(`/transactions/hold/${holdReferenceId}`);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
