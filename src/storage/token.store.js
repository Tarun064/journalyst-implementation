// Simple in-memory token store
const tokens = new Map();

function _key(userId, broker) {
  return `${userId}:${broker}`;
}

function saveToken(userId, broker, token) {
  tokens.set(_key(userId, broker), token);
}

function getToken(userId, broker) {
  return tokens.get(_key(userId, broker));
}

module.exports = { saveToken, getToken };
