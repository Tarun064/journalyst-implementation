# Broker Sync Implementation (Assessment-ready)

This project implements a Broker Adapter Layer (one-way sync) focusing on the **implementation** and functionality asked in the assessment.

What it includes:
- Adapter interface and one adapter implementation (Zerodha simulated)
- Token management (in-memory) with expiry & refresh flow
- Sync orchestration: `syncTrades(userId, brokerName)`
- Trade normalizer to convert broker raw data into a canonical Trade object
- Clean modular structure so their team can plug in their own API keys/adapter implementation easily

Run:
```
npm install
npm start
```

API (for quick testing):
- POST /seed-token  -> seed token for user (body: userId, broker, accessToken, refreshToken, ttlSeconds)
- GET  /sync       -> manual sync (query: userId, broker, since)

Notes:
- This implementation intentionally keeps adapters simple and focuses on the sync logic and normalization.
- To integrate a real broker, swap the adapter functions in `src/adapters/zerodha.adapter.js` with real HTTP calls.
