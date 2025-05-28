const express = require('express');
const router = express.Router();
const pool = require('../db'); // your PostgreSQL connection

// POST route to create a new transaction
router.post('/transactions', async (req, res) => {
  const { id, book_id, borrow_date, due_date,  status } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO transactions (id, book_id, borrow_date, due_date,  status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [id, book_id, borrow_date, due_date,  status || 'borrowed']
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

router.get('/transactions', async (req, res) => {
  const { book_id } = req.query;

  try {
    let query = 'SELECT * FROM transactions';
    const params = [];

    if (book_id) {
      query += ' WHERE book_id = $1';
      params.push(book_id);
    }

    const result = await pool.query(query, params);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

router.put('/return/:id', async (req, res) => {
  const { id } = req.params;
  const { status ,return_date} = req.body;
  try {
    const query = `
      UPDATE transactions
      SET return_date = $1,
          status = $2
      WHERE transaction_id = $3
      RETURNING *;
    `;
console.log(query)
    const result = await pool.query(query, [return_date,status, id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json({
      message: 'Transaction updated successfully',
      updatedTransaction: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
