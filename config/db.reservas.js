const mysql = require('mysql2/promise');


const poolReservas = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'tu_password',
    database: 'db_reservas',
    waitForConnections: true,
    connectionLimit: 10
});

console.log('Conexión establecida con DB Reservas');
module.exports = poolReservas;