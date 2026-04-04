const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Preview how many points/cashback a customer would earn for an order before placing it.
// Body matches the Gameball /orders/cashback schema.
router.post('/cashback-preview', async (req, res) => {
  try {
    const { data } = await gameball.post('/orders/cashback', req.body);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// Place a completed order in Gameball (triggers rewards, cashback, tier progress).
// Body matches the Gameball /orders schema.
router.post('/place', async (req, res) => {
  try {
    const { data } = await gameball.post('/orders', req.body);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
