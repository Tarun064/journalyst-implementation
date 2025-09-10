const express = require('express');
const bodyParser = require('body-parser');
const tradeRoutes = require('./routes/trade.routes');

const app = express();
app.use(bodyParser.json());

// Routes
app.use('/api', tradeRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
