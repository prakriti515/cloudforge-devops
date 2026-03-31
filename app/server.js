const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));   // We'll create a simple public folder for HTML

// In-memory guestbook messages
let messages = [];

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// API to get all messages
app.get('/api/messages', (req, res) => {
  res.json(messages);
});

// API to post a new message
app.post('/api/messages', (req, res) => {
  const { name, message } = req.body;
  if (name && message) {
    messages.push({
      name: name.trim(),
      message: message.trim(),
      timestamp: new Date().toLocaleString()
    });
    res.json({ success: true, message: "Message posted successfully!" });
  } else {
    res.status(400).json({ error: "Name and message are required" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 CloudForge Guestbook running on http://localhost:${PORT}`);
});
