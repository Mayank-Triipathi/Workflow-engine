const mysql = require("mysql2/promise");

const host = process.env.MYSQL_HOST || "mysql";
const user = process.env.MYSQL_USER || "root";
const password = process.env.MYSQL_PASSWORD;
const database = process.env.MYSQL_DATABASE || "workflow_engine";

const db = mysql.createPool({
  host: host,
  user: user,
  password: password,
  database: database,
});

module.exports = { db };