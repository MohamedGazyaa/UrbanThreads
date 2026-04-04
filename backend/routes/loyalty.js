const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Get points balance for a customer
router.get('/:customerId/balance', async (req, res) => {
  try {
    const { customerId } = req.params;
    const balanceRes = await gameball.get(`/customers/${customerId}/balance`);
    res.json(balanceRes.data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// Get tier progress for a customer
router.get('/:customerId/tier-progress', async (req, res) => {
  try {
    const { customerId } = req.params;
    const tierRes = await gameball.get(`/customers/${customerId}/tier-progress`);
    res.json(tierRes.data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// Get tiers configuration
router.get('/configurations/tiers', async (_req, res) => {
  try {
    const tiersRes = await gameball.get('/configurations/tiers');
    res.json(tiersRes.data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;