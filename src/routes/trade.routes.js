const express = require('express');
const { syncTrades } = require('../services/sync.service');
const { saveToken, getToken } = require('../storage/token.store');

const router = express.Router();

// Save token (simulate login)
router.post('/token', (req, res) => {
  const { userId, broker, accessToken, refreshToken, expiresAt } = req.body;
  if (!userId || !broker || !accessToken) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  saveToken(userId, broker, { accessToken, refreshToken, expiresAt });
  res.json({ success: true });
});

// Get token
router.get('/token/:userId/:broker', (req, res) => {
  const { userId, broker } = req.params;
  const token = getToken(userId, broker);
  if (!token) return res.status(404).json({ error: 'Token not found' });
  res.json(token);
});

// Sync trades
router.post('/sync-trades', async (req, res, next) => {
  try {
    const { userId, broker } = req.body;
    if (!userId || !broker) {
      return res.status(400).json({ error: 'Missing userId or broker' });
    }
    const trades = await syncTrades(userId, broker);
    res.json(trades);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
