const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Get available redemption options for a customer at checkout.
// Returns their redeemable coupons and a cashback preview for the given order amount.
// Query: ?amount=<orderAmount>
router.get('/redemption-options/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;
    const { amount } = req.query;

    const requests = [gameball.get(`/customers/${customerId}/coupons`)];

    if (amount) {
      requests.push(
        gameball.post('/payments/cashback', {
          customerId,
          amount: parseFloat(amount),
        })
      );
    }

    const [couponsRes, cashbackRes] = await Promise.all(requests);
    res.json({
      coupons: couponsRes.data,
      cashbackPreview: cashbackRes?.data ?? null,
    });
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// Hold (reserve) points during checkout to prevent double-spending.
// Body: { customerId, pointsToHold, amountToHold, otp }
router.post('/hold-points', async (req, res) => {
  try {
    const { data } = await gameball.post('/transactions/hold', req.body);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
