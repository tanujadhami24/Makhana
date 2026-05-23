import React from "react";

function Products({ onBack }) {
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={onBack} style={{ marginBottom: "20px" }}>
        Back to Home
      </button>
      <h1>Our Makhana Products</h1>
      <p>Here are our delicious makhana flavors!</p>
      {/* Add product listings here */}
    </div>
  );
}

export default Products;
