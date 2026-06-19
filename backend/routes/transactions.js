// Transaction routes — list and create.

const express = require('express');
const db = require('../db/connection');
const { generateTransactions, txnId, REGIONS } = require('../db/mockData');

const router = express.Router();

// GET /api/transactions — most recent 20 transactions.
router.get('/', async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT id, amount, currency, status, source_bank, destination_bank,
              region, created_at AS timestamp
       FROM transactions
       ORDER BY created_at DESC
       LIMIT 20`
    );
    if (result.rows.length > 0) {
      return res.json(result.rows);
    }
    return res.json(generateTransactions(20));
  } catch (err) {
    // DB unreachable — serve generated mock data.
    return res.json(generateTransactions(20));
  }
});

// POST /api/transactions — create a new transaction.
// Body: { amount, source, destination, currency }
router.post('/', async (req, res, next) => {
  try {
    const { amount, source, destination, currency } = req.body || {};

    // Validation.
    if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
      return res.status(400).json({ error: 'Bad Request', message: '`amount` is required and must be a number.' });
    }
    if (Number(amount) <= 0) {
      return res.status(400).json({ error: 'Bad Request', message: '`amount` must be greater than zero.' });
    }
    if (!source || !destination) {
      return res.status(400).json({ error: 'Bad Request', message: '`source` and `destination` are required.' });
    }

    const newTxn = {
      id: txnId(),
      amount: Number(Number(amount).toFixed(2)),
      currency: currency || 'USD',
      status: 'Pending',
      source_bank: source,
      destination_bank: destination,
      region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
      timestamp: new Date().toISOString(),
    };

    // Persist if the database is available; otherwise echo back the object.
    try {
      const result = await db.query(
        `INSERT INTO transactions
           (id, amount, currency, status, source_bank, destination_bank, region)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id, amount, currency, status, source_bank, destination_bank,
                   region, created_at AS timestamp`,
        [newTxn.id, newTxn.amount, newTxn.currency, newTxn.status,
         newTxn.source_bank, newTxn.destination_bank, newTxn.region]
      );
      return res.status(201).json(result.rows[0]);
    } catch (dbErr) {
      // No DB — still return the created resource so the API stays usable.
      return res.status(201).json(newTxn);
    }
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
