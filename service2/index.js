const express = require('express');
const app = express();
const PORT = 8082;

app.get('/', (req, res) => {
  res.send('Hello from Service 2 (port ' + PORT + ')');
});

app.get('/time', (req, res) => {
  res.json({ now: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`Service2 listening on ${PORT}`));
