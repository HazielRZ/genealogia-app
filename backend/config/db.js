// db.js
const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'genealogia_core',
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    max: 20, // Límite de conexiones simultáneas en el pool
    idleTimeoutMillis: 30000
});

module.exports = {
    query: (text, params) => pool.query(text, params),
};