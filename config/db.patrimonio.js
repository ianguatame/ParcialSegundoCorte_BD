const mysql = require('mysql2/promise');


const poolPatrimonio = mysql.createPool({
    host: 'localhost',
    user: 'root', 
    password: 'tu_password', 
    database: 'db_patrimonio',
    waitForConnections: true,
    connectionLimit: 10
});

console.log('Conexión establecida con DB Patrimonio');
module.exports = poolPatrimonio;