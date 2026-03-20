const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// API endpoint that takes Name as input and returns "Thanks Name"
app.get('/thanks/:name', (req, res) => {
  const name = req.params.name;
  res.json({ message: `Thanks ${name}` });
});

// Alternative POST endpoint
app.post('/thanks', (req, res) => {
  const name = req.body.name;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  res.json({ message: `Thanks ${name}` });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
