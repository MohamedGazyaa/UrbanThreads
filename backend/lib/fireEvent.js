const gameball = require('./gameballClient');

async function fireEvent(customerId, eventName, eventData = {}) {
  const { data } = await gameball.post('/events', {
    customerId,
    events: { [eventName]: eventData },
  });
  return data;
}

module.exports = fireEvent;
