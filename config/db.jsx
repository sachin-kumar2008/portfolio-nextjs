import mysql from "mysql2/promise";

const host = process.env.MYSQL_HOST || "localhost";
const port = Number(process.env.MYSQL_PORT || 3306);
const user = process.env.MYSQL_USER || "root";
const password = process.env.MYSQL_PASSWORD || "sachin$50";
const database = process.env.MYSQL_DATABASE || "portfolio";

export const db = mysql.createPool({
  host,
  port,
  user,
  password,
  database,
});