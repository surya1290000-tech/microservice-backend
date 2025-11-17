const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = 8081;

app.get('/', (req, res) => {
  res.send('Hello from Service 1 (port ' + PORT + ')');
});

// Example endpoint calling service2 by Docker service name:
app.get('/call-service2', async (req, res) => {
  try {
    const r = await fetch('http://service2:8082/');
    const text = await r.text();
    res.send(`Service1 got response: ${text}`);
  } catch (err) {
    res.status(500).send('Error calling service2: ' + err.message);
  }
});

app.listen(PORT, () => console.log(`Service1 listening on ${PORT}`));
