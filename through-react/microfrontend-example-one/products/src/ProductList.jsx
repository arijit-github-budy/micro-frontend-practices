import React from "react";
import { useParentContext } from "container/context";

const ProductList = ({ title }) => {
  const parentState = useParentContext();
  console.log("Product List: Parent State:", parentState);
  const products = [
    { id: 1, name: "Laptop", price: "₹50,000" },
    { id: 2, name: "Mobile", price: "₹20,000" },
    { id: 3, name: "Headphones", price: "₹5,000" },
  ];

  return (
    <div style={{ padding: "20px", background: "#f0f0f0" }}>
      <h2>🛍️ Products Microfrontend {title}</h2>
      <p>Port 3002 pe chal raha hai</p>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            background: "white",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
          }}
        >
          <strong>{product.name}</strong> - {product.price}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
