import React, { useState, useEffect } from "react";

export default function Home({ products, onProductClick }) {
  const [index, setIndex] = useState(0);

  // الانتقال التلقائي كل 3 ثواني
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [products.length]);

  function next() {
    setIndex((index + 1) % products.length);
  }

  function prev() {
    setIndex((index - 1 + products.length) % products.length);
  }

  return (
    <div style={{ textAlign: "center", paddingTop: "20px" }}>

      {/* السلايدر */}
      <div
        style={{
          width: "90%",
          maxWidth: "350px",
          margin: "auto",
          position: "relative"
        }}
      >
        
        <img
          src={products[index].img}
          alt={products[index].name}
          onClick={() => onProductClick(products[index])}
          style={{
            width: "100%",
            height: "260px",
            objectFit: "contain",
            borderRadius: "14px",
            cursor: "pointer",
            boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
            background: "#fff",
            padding: "10px"
          }}
        />

        
        <button
          onClick={prev}
          style={{
            position: "absolute",
            top: "50%",
            left: "-10px",
            transform: "translateY(-50%)",
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: "50%",
            width: "35px",
            height: "35px",
            cursor: "pointer",
            fontSize: "18px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.2)"
          }}
        >
          ‹
        </button>

        
        <button
          onClick={next}
          style={{
            position: "absolute",
            top: "50%",
            right: "-10px",
            transform: "translateY(-50%)",
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: "50%",
            width: "35px",
            height: "35px",
            cursor: "pointer",
            fontSize: "18px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.2)"
          }}
        >
          ›
        </button>

      </div>

      <h2 style={{ marginTop: "15px" }}>{products[index].name}</h2>
      <p style={{ fontSize: "18px", color: "#555" }}>
        {products[index].price} دينار
      </p>

    </div>
  );
}
