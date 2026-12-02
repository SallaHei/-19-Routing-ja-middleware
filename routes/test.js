
const express = require('express');
const router = express.Router();
const connection = require('../database');

router.get('/', (req, res) => {
    connection.query(
        'SELECT DATABASE() AS tietokanta, VERSION() AS versio',
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json(results);
        }
    );
});

module.exports = router;
