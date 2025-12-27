// STEP 7.1 — Import packages
const express = require('express');
require('dotenv').config();
const sqlite3 = require('sqlite3');

// STEP 7.2 — Create Express app
const app = express();

// STEP 7.3 — Connect to database
const db = new sqlite3.Database(
    process.env.data_source,
    sqlite3.OPEN_READWRITE
);

// STEP 7.4 — Middleware
app.use(express.json());

// STEP 7.5 — Routes go here (next steps)
app.get('/trees', (req, res, next) => {
    const sql = 'SELECT * FROM trees';
    const params = [];

    db.all(sql, params, (err, rows) => {
        if (err) {
            next(err);
        } else {
            res.json(rows);
        }
    });
});

app.get('/trees/:id', (req, res, next) => {
    const sql = 'SELECT * FROM trees WHERE id = ?';
    const params = [req.params.id];

    db.get(sql, params, (err, row) => {
        if (err) {
            next(err);
        } else {
            res.json(row);
        }
    });
});

app.post('/trees', (req, res, next) => {
    const sql = `
    INSERT INTO trees (name, location, height_ft)
    VALUES (?, ?, ?)
  `;
    const params = [
        req.body.name,
        req.body.location,
        req.body.height
    ];

    const sqlLast = 'SELECT * FROM trees ORDER BY id DESC LIMIT 1';

    db.run(sql, params, (err) => {
        if (err) {
            next(err);
        } else {
            db.get(sqlLast, [], (err, row) => {
                res.json(row);
            });
        }
    });
});

// STEP 7.6 — Start server
const port = 3000;
app.listen(port, () => {
    console.log('Server listening on port', port);
});