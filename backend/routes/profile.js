const express = require('express');
const router = express.Router();
const gameball = require('../lib/gameballClient');
const fireEvent = require('../lib/fireEvent');

const PROFILE_FIELDS = ['displayName', 'firstName', 'lastName', 'email', 'gender', 'mobile', 'dateOfBirth'];

router.post('/complete', async (req, res) => {
  try {
    const { customerId, displayName, firstName, lastName, email, gender, mobile, dateOfBirth } = req.body;

    const customerAttributes = omitEmpty({ displayName, firstName, lastName, email, gender, mobile, dateOfBirth });

    const payload = omitEmpty({
      customerId,
      email,
      mobile,
      customerAttributes: Object.keys(customerAttributes).length ? customerAttributes : undefined,
    });

    const { data } = await gameball.post('/customers', payload);

    // Fire profile_completed event only when every profile field is present
    const allFilled = PROFILE_FIELDS.every((f) => req.body[f]);
    if (allFilled) {
      await fireEvent(customerId, 'profile_completed', { displayName, firstName, lastName, email, gender, mobile, dateOfBirth });
    }

    res.json(data);
  } catch (err) {
    res.status(err.response?.status ?? 500).json({ error: err.response?.data ?? err.message });
  }
});

function omitEmpty(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== '')
  );
}

module.exports = router;
