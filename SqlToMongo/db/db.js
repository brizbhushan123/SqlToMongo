require('dotenv').config();
const mysql = require('mysql');
obj = new Object();
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: process.env.DB_PORT,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});
obj.mysql = pool;
module.exports = obj;