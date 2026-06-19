// Liquidity routes.

const express = require('express');
const db = require('../db/connection');
const { generateLiquidity } = require('../db/mockData');

const router = express.Router();

// GET /api/liquidity — liquidity percentages per market.
router.get('/', async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT market, percent FROM liquidity ORDER BY id ASC'
    );
    if (result.rows.length > 0) {
      // pg returns NUMERIC as string — coerce to number for the frontend.
      return res.json(
        result.rows.map((r) => ({ market: r.market, percent: Number(r.percent) }))
      );
    }
    return res.json(generateLiquidity());
  } catch (err) {
    return res.json(generateLiquidity());
  }
});

module.exports = router;
