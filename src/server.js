const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'views.json');

// Initialize views file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ totalViews: 0 }));
}

// Get total views
app.get('/api/views', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  res.json({ totalViews: data.totalViews });
});

// Increment views
app.post('/api/views', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  data.totalViews += 1;
  fs.writeFileSync(DATA_FILE, JSON.stringify(data));
  res.json({ totalViews: data.totalViews });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

