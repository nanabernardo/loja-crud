import { useEffect, useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);

  //Busca todos produtos do backend
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleAdd = (product) => {
    setProducts([...products, product]);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Loja de Produtos</h1>
      <ProductForm onAdd={handleAdd} />
      <ProductList products={products} onDelete={handleDelete} />
    </div>
  );
}

export default App;
