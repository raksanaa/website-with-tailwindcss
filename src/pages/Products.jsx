import React, { useState } from "react";
import { Link } from "react-router-dom";
import { products, categories } from "../utils/api";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(product => product.category === selectedCategory);
  
  const productList = filteredProducts;

  return (
    <main style={{ padding: "50px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ color: "#000", fontSize: "2.5rem", textAlign: "center", marginBottom: "30px", fontWeight: "700" }}>Our Toy Collection</h2>
        
        <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "40px", flexWrap: "wrap" }}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              style={{
                padding: "10px 20px",
                fontSize: "0.9rem",
                background: selectedCategory === category.id ? "#1e3c72" : "white",
                color: selectedCategory === category.id ? "white" : "#1e3c72",
                border: "2px solid #1e3c72",
                borderRadius: "25px",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              {category.name}
            </button>
          ))}
        </div>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
          gap: "30px" 
        }}>
          {productList.map((product) => (
            <div key={product.id} 
              className="professional-card"
              style={{
                padding: "20px"
              }}
            >
              <img 
                src={product.img} 
                alt={product.name} 
                style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px" }}
              />
              <h3 style={{ fontSize: "1.4rem", margin: "10px 0", color: "#1e3c72", fontWeight: "600" }}>{product.name}</h3>
              <p style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#2a5298", margin: "10px 0" }}>${product.price}</p>
              <p style={{ fontSize: "0.85rem", color: "#777", lineHeight: "1.5", marginTop: "10px" }}>{product.description}</p>
              <Link to={`/product/${product.id}`}>
                <button style={{ width: "100%", marginTop: "15px", fontSize: "0.9rem" }}>
                  VIEW DETAILS
                </button>
              </Link>
            </div>
          ))}
        </div>
    </main>
  );
}

export default Products;
