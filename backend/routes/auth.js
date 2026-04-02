const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const gameball = require('../lib/gameballClient');

const MOCK_PASSWORD = 'admin';

// POST /api/auth/login
// Looks up the email as a Gameball customerId via /details.
// 404 = no account. Correct password = success with full customer details.
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  if (password !== MOCK_PASSWORD) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  try {
    const { data: details } = await gameball.get(`/customers/${encodeURIComponent(email)}/details`);
    const user = buildUser(email, details);
    const token = jwt.sign({ id: email, email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token, user });
  } catch (err) {
    if (err.response?.status === 404) {
      return res.status(404).json({ error: 'No account found with this email.' });
    }
    return res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

// POST /api/auth/register
// Creates the customer in Gameball, then fetches their full details and returns a JWT.
router.post('/register', async (req, res) => {
  const { email, nickname, password } = req.body;

  if (!email || !nickname || !password) {
    return res.status(400).json({ error: 'Email, nickname, and password are required.' });
  }
  if (password !== MOCK_PASSWORD) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  try {
    await gameball.post('/customers', {
      customerId: email,
      customerAttributes: { email, displayName: nickname },
    });
  } catch (err) {
    return res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }

  try {
    const { data: details } = await gameball.get(`/customers/${encodeURIComponent(email)}/details`);
    const user = buildUser(email, details);
    const token = jwt.sign({ id: email, email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.status(201).json({ token, user });
  } catch (err) {
    return res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

function buildUser(email, details) {
  const attr = details.customerAttributes ?? {};
  return {
    id: email,
    email,
    nickname: attr.displayName ?? null,
    firstName: attr.firstName ?? null,
    lastName: attr.lastName ?? null,
    gender: attr.gender ?? null,
    mobile: attr.mobile ?? null,
    dateOfBirth: attr.dateOfBirth ?? null,
  };
}

module.exports = router;
