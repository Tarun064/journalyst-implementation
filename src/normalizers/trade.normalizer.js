function normalizeTrade({ userId, broker, raw }) {
  return {
    id: `${broker}:${raw.trade_id}`,
    userId,
    broker,
    externalTradeId: raw.trade_id,
    symbol: raw.tradingsymbol,
    side: raw.transaction_type === 'BUY' ? 'BUY' : 'SELL',
    quantity: Number(raw.quantity),
    avgPrice: Number(raw.average_price || 0),
    currency: raw.currency || 'INR',
    executedAt: new Date(raw.timestamp).toISOString(),
    fees: raw.charges?.total || 0,
    raw,
  };
}

module.exports = { normalizeTrade };
