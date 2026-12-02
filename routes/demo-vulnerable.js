// Demo file: intentionally vulnerable, for Snyk PR check and Agent Fix demo only.
const express = require('express');
const mysql = require('mysql');
const { exec } = require('child_process');
const fs = require('fs');

const router = express.Router();
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'todos'
});

// Demo route 1: SQL injection (user input concatenated into query)
router.get('/search', (req, res) => {
  const query = "SELECT * FROM todos WHERE title = '" + req.query.title + "'";
  db.query(query, (err, rows) => res.json(rows));
});

// Demo route 2: command injection (user input passed to a shell)
router.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, stdout) => res.send(stdout));
});

// Demo route 3: path traversal (user input used to build a file path)
router.get('/file', (req, res) => {
  res.send(fs.readFileSync('./uploads/' + req.query.name, 'utf8'));
});

module.exports = router;
