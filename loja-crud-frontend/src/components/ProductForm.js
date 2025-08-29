import { useState } from "react";

export default function ProductForm({ onAdd }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    //Validação simples
    if (!name || !quantity) {
      alert("Preencha nome e quantidade!");
      return;
    }

    const response = await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, quantity: parseInt(quantity) }),
    });

    const data = await response.json();

    if (response.ok) {
      onAdd(data); //passa para o componente pai atualizar a lista
      setName("");
      setQuantity("");
    } else {
      alert(data.error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nome do Produto"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Quantidade"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button type="submit">Adicionar Produto </button>
    </form>
  );
}
