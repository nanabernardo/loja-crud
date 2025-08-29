import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";

const app = express();

app.use(cors());
app.use(express.json()); //express entende o JSON no body

app.use("/products", productsRouter);

//opicional: rota raiz para teste
app.get("/", (req, res) => {
  res.send("servidor rodando!");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
