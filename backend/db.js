
require("dotenv").config();

const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5434),
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "shopkart",
});

pool.on("connect", () => {
  console.log("Connected to ShopKart PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("PostgreSQL connection error:", err.message);
});

module.exports = pool;
