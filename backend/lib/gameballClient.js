const axios = require('axios');

const gameballClient = axios.create({
  baseURL: 'https://api.gameball.co/api/v4.0/integrations',
  headers: {
    'Content-Type': 'application/json',
    APIKey: process.env.GAMEBALL_API_KEY,
    SecretKey: process.env.GAMEBALL_SECRET_KEY,
  },
});

module.exports = gameballClient;
