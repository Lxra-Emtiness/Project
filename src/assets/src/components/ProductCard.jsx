import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  const [size, setSize] = useState("one");

  return (
    <div className="card">

      <div className="badge">
        🔥 ขายดี
      </div>

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="card-body">

        <h2>{product.name}</h2>

        <p>{product.description}</p>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
        >
          <option value="half">500 กรัม</option>
          <option value="one">1 กิโล</option>
          <option value="two">2 กิโล</option>
        </select>

        <h3>
          ฿ {product.price[size]}
        </h3>

        <button
          onClick={() =>
            addToCart(product, size)
          }
        >
          🛒 เพิ่มลงตะกร้า
        </button>

      </div>

    </div>
  );
}

export default ProductCard;