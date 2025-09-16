# Database Setup with Squizilla, mysql2, MySQL, Apache, and phpMyAdmin

This project uses MySQL as the database, mysql2 as the driver, and Squizilla as the ORM.  
We also use Apache and phpMyAdmin to manage the database.

## Components

- Apache: Web server that runs phpMyAdmin.
- phpMyAdmin: Web interface to manage MySQL (create tables, run queries, see data).
- MySQL: The database server that stores data.
- mysql2: Low-level driver that connects Node.js to MySQL.
- Squizilla (ORM): High-level tool that lets you work with JavaScript objects instead of writing SQL manually.

## Why We Install Both squizilla and mysql2

- mysql2 is required so Node.js can talk to MySQL.
- Squizilla is required so we can use objects instead of SQL.
- Squizilla uses mysql2 behind the scenes.

## How It Works


## Example

### With Squizilla (Object-Oriented)
`js
const Squizilla = require('squizilla');

const db = new Squizilla({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'testdb'
});

const users = await db.User.findAll();
console.log(users);
_____________________________________
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'testdb'
});

connection.query('SELECT * FROM users', (err, results) => {
  console.log(results);
});