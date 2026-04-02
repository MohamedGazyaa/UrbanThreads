const express = require('express');
const router = express.Router();
const fireEvent = require('../lib/fireEvent');

// POST /api/events
// Body: { customerId, eventName, eventData }
router.post('/', async (req, res) => {
  try {
    const { customerId, eventName, eventData = {} } = req.body;
    const data = await fireEvent(customerId, eventName, eventData);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

module.exports = router;
