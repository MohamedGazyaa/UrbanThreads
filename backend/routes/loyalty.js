const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Get full loyalty profile for a customer (points balance, tier, coupons, etc.)
router.get('/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;
    const [detailsRes, couponsRes] = await Promise.all([
      gameball.get(`/customers/${customerId}/details`),
      gameball.get(`/customers/${customerId}/coupons`),
    ]);
    res.json({
      details: detailsRes.data,
      coupons: couponsRes.data,
    });
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
