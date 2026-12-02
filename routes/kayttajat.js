const express = require('express');
const router = express.Router();
const connection = require('../database');

router.get('/', (req, res) => {
    connection.query('SELECT * FROM kayttajat', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

router.post('/', (req, res) => {
    const { nimi, email } = req.body;

    connection.query(
        'INSERT INTO kayttajat (nimi, email) VALUES (?, ?)',
        [nimi, email],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                viesti: 'Käyttäjä lisätty onnistuneesti!',
                id: results.insertId
            });
        }
    );
});

router.delete('/:id', (req, res) => {
    console.log('DELETE-reitti ladattu');

    const id = req.params.id;


    connection.query(
        'DELETE FROM kayttajat WHERE id = ?',
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({
                    viesti: 'Käyttäjää ei löytynyt.'
                });
            }

            res.json({
                viesti: 'Käyttäjä poistettu onnistuneesti!',
                id: id
            });
        }
    );
});


router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { nimi, email } = req.body;

    connection.query(
        'UPDATE kayttajat SET nimi = ?, email = ? WHERE id = ?',
        [nimi, email, id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({
                    viesti: 'Käyttäjää ei löytynyt.'
                });
            }

            res.json({
                viesti: 'Käyttäjän tiedot päivitetty onnistuneesti!',
                id: id
            });
        }
    );
});

module.exports = router;