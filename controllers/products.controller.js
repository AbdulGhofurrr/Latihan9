import db from "../models/db.js";

export const getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(result);
  });
};

export const getProductById = (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM products WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Product not found" });

    res.json(result[0]);
  });
};

export const createProduct = (req, res) => {
  const data = req.body;

  db.query("INSERT INTO products SET ?", data, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ id: result.insertId, ...data });
  });
};

export const updateProduct = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  db.query("UPDATE products SET ? WHERE id=?", [data, id], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ id, ...data });
  });
};

export const deleteProduct = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM products WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Product deleted" });
  });
};
