import React from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({ addToCart }) {
  return (
    <section className="products">

      <h1>🥩 สินค้าทั้งหมด</h1>

      <div className="grid">

        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}

      </div>

    </section>
  );
}

export default ProductList;