import React from "react";
import "./Products.css";

function Products({ onBack }) {
  return (
    <div className="products-page reveal reveal-up">
      <header className="products-header">
        <button className="btn-ghost" onClick={onBack}>← Back to Home</button>
      </header>

      <main className="products-main">
        <h1 className="products-title">Our Makhana Products</h1>
        <p className="products-sub">Here are our delicious makhana flavors!</p>
        {/* Add product listings here */}
      </main>
    </div>
  );
}

export default Products;
