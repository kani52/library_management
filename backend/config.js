const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',     // Change this if using a remote database
  user: 'root',          // Your MySQL username
  password: '1234',          // Your MySQL password
  database: 'library_db',      // Your database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
  connection.release();
});

module.exports = pool;
