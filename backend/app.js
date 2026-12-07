
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "ShopKart backend is running!",
  });
});

// Get all products
app.get("/api/products", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products ORDER BY id DESC"
    );

    res.json({
      success: true,
      products: result.rows,
    });
  } catch (error) {
    console.error("Products error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to fetch products",
    });
  }
});

// Add a new product
app.post("/api/products", async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;

    if (!name || price === undefined || Number(price) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid product name and price are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO products
       (name, description, price, stock, category)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, description || null, price, stock || 0, category || null]
    );

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: result.rows[0],
    });
  } catch (error) {
    console.error("Add product error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to add product",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ShopKart backend running on port ${PORT}`);
});
