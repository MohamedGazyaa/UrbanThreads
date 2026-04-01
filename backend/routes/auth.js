const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const gameball = require('../lib/gameballClient');

const MOCK_PASSWORD = 'admin';

// POST /api/auth/login
// Accepts any email with password "admin". Returns a JWT.
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  if (password !== MOCK_PASSWORD) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const user = { id: email, email };
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user });
});

// POST /api/auth/register
// Accepts any email + nickname with password "admin".
// Creates the customer in Gameball and returns a JWT.
router.post('/register', async (req, res) => {
  const { email, nickname, password } = req.body;

  if (!email || !nickname || !password) {
    return res.status(400).json({ error: 'Email, nickname, and password are required.' });
  }
  if (password !== MOCK_PASSWORD) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  try {
    const gbRes = await gameball.post('/customers', {
      customerId: email,
      customerAttributes: {
        email,
        displayName: nickname,
      },
    });
    console.log('[Gameball /customers] status:', gbRes.status, 'body:', JSON.stringify(gbRes.data));
  } catch (err) {
    console.error('[Gameball /customers] error:', err.response?.status, JSON.stringify(err.response?.data ?? err.message));
    return res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }

  const user = { id: email, email, nickname };
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user });
});

module.exports = router;
