// index.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const bookRoutes = require('./routes/book');
app.use('/', bookRoutes);

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Library Management System API');
}
);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
