const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbpraktikum8'
});

db.connect((err) => {
    if (err) {
        console.error('Koneksi gagal:', err);
    } else {
        console.log('Terhubung ke database MySQL');
    }
});

module.exports = db;