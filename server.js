const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

// Contact API
app.post('/contact', (req, res) => {
  console.log(req.body);
  res.json({ success: true, message: 'Message sent successfully 🚀' });
});

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("New Contact Form Submission:");
  console.log(name, email, message);

 
  res.json({
    success: true,
    message: "Message sent successfully 🚀"
  });
});