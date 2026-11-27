const express = require('express');
const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'taxi-api' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Taxi API started');
});
