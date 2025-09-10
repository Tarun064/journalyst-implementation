const { getValidToken } = require('./token.service');
const { normalizeTrade } = require('../normalizers/trade.normalizer');

// In real system → call broker API here
async function fetchTradesFromBroker(token, { since } = {}) {
  // Placeholder: replace with broker SDK / axios calls
  return [
    {
      trade_id: 'T123',
      tradingsymbol: 'INFY',
      transaction_type: 'BUY',
      quantity: 10,
      average_price: 1575.5,
      timestamp: new Date().toISOString(),
      charges: { total: 2.5 },
      currency: 'INR',
    },
  ];
}

async function syncTrades(userId, broker, { since } = {}) {
  const token = await getValidToken(userId, broker);
  const rawTrades = await fetchTradesFromBroker(token, { since });
  if (!rawTrades || rawTrades.length === 0) return [];
  return rawTrades.map(r => normalizeTrade({ userId, broker, raw: r }));
}

module.exports = { syncTrades };
