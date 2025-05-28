// routes/books.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/books', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/my-book-admin/:id', async (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM books WHERE book_id=$1 RETURNING *;`;
  const result = await pool.query(query, [id]);

  if (result.rowCount === 0) {
    return res.status(404).json({ message: 'Transaction not found' });
  }
  res.json({
    message: 'Book delete successfull',
  });
});

module.exports = router;
