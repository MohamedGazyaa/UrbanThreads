const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');

// Complete / update a customer's profile attributes in Gameball.
// Body: { customerId, displayName, email, dateOfBirth, gender, custom: { ... } }
router.post('/complete', async (req, res) => {
  try {
    const { customerId, ...customerAttributes } = req.body;
    const { data } = await gameball.post('/customers', {
      customerId,
      customerAttributes,
    });
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
