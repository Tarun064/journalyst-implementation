const { getToken, saveToken } = require('../storage/token.store');

// Simulated refresh – in real world replace with broker API call
async function refreshToken(refreshToken) {
  if (!refreshToken) throw new Error('No refresh token');
  return {
    accessToken: `new_access_${Date.now()}`,
    refreshToken,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  };
}

async function getValidToken(userId, broker) {
  const record = getToken(userId, broker);
  if (!record) throw new Error('No token for user/broker');

  const expired = !record.expiresAt || new Date(record.expiresAt) <= new Date();
  if (!expired) return record;

  const refreshed = await refreshToken(record.refreshToken);
  saveToken(userId, broker, refreshed);
  return refreshed;
}

module.exports = { getValidToken, refreshToken };
