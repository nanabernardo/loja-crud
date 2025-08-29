export default function ProductList({ products, onDelete }) {
  const handleDelete = async (id) => {
    const response = await fetch(`http://localhost:3000/products/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      onDelete(id); //atualiza lista no componente pai
    } else {
      const data = await response.json();
      alert(data.error);
    }
  };

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} - {p.quantity}
          <button onClick={() => handleDelete(p.id)}>Excluir</button>
        </li>
      ))}
    </ul>
  );
}
