import express from "express";
import db from "../db.js";

const router = express.Router();

//CREATE
router.post("/", async (req, res) => {
  try {
    const { name, quantity } = req.body;
    if (!name || quantity === undefined) {
      return res
        .status(400)
        .json({ error: "Nome e quantidade são obrigatórios." });
    }
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 0) {
      return res
        .status(400)
        .json({ error: "Quantidade deve ser inteiro >= 0." });
    }

    const result = await db.run(
      "INSERT INTO products (name, quantity) VALUES (?,?)",
      [name.trim(), qty]
    );
    const created = await db.get(
      "SELECT * FROM products WHERE id= ?",
      result.lastID
    );
    res.status(201).json(created);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao criar produto." });
  }
});

//READ ALL
router.get("/", async (req, res) => {
  try {
    const items = await db.all("SELECT * FROM products");
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao listar produtos." });
  }
});

//READ (1 item)
router.get("/:id", async (req, res) => {
  try {
    const item = await db.get(
      "SELECT * FROM products WHERE id = ?",
      req.params.id
    );
    if (!item)
      return res.status(404).json({ error: "Produto não encontrado." });
    res.json(item);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao buscar produto." });
  }
});

//UPDATE
router.put("/:id", async (req, res) => {
  try {
    const { name, quantity } = req.body;
    if (!name || quantity === undefined) {
      return res
        .status(400)
        .json({ error: "Nome e quantidade são obrigatórios." });
    }

    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 0) {
      return res
        .status(400)
        .json({ error: "Quantidade deve ser inteiro >= 0." });
    }

    const result = await db.run(
      "UPDATE products SET name = ?, quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id= ?",
      [name.trim(), qty, req.params.id]
    );
    if (result.changes === 0) {
      return res.status(400).json({ error: "Produto não encontrado." });
    }
    const updated = await db.get(
      "SELECT * FROM products WHERE id = ?",
      req.params.id
    );
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar produto." });
  }
});

//DELETE
router.delete("/:id", async (req, res) => {
  try {
    const result = await db.run(
      "DELETE FROM products WHERE id = ?",
      req.params.id
    );
    if (result.changes === 0) {
      return res.status(404).json({ error: "Produto não encontrado." });
    }
    res.json({ message: "Produto deletado com sucesso." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao deletar produto." });
  }
});

export default router;
