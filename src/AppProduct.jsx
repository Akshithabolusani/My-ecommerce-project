// AppProduct.jsx
import React, { useState } from "react";

const AppProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]); // store added products in state

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        price: Number(price),
      }),
    });

    const data = await response.json();
    console.log("✅ Product added:", data);

    // 🔹 Update local state so UI shows the new product
    setProducts([...products, data]);

    setTitle("");
    setPrice("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter product title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <h3>Added Products:</h3>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.title} — ${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AppProduct;
