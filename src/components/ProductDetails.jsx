import React from "react";

export default function ProductDetails({ product, onBack }) {
  if (!product) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>لا يوجد منتج لعرضه</h2>
        <button
          onClick={onBack}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          رجوع
        </button>
      </div>
    );
  }

  return (
    <div className="details-page" style={{ position: "relative", paddingTop: "60px" }}>
      
      {/* زر رجوع */}
      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          background: "white",
          border: "1px solid #ddd",
          padding: "10px",
          borderRadius: "50%",
          width: "42px",
          height: "42px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          fontSize: "20px",
        }}
      >
        ←
      </button>

      {/* صورة المنتج */}
      <img
        src={product.img.startsWith("/") ? product.img : "/" + product.img}
        alt={product.name}
        style={{
          width: "260px",
          height: "260px",
          objectFit: "contain",
          display: "block",
          margin: "20px auto",
        }}
      />

      {/* اسم */}
      <h2>{product.name}</h2>

      {/* السعر */}
      <p style={{ color: "#555", fontSize: "18px", marginTop: "10px" }}>
        سعر المنتج: {product.price} دينار
      </p>

      {/* الوصف */}
      <p style={{ marginTop: "15px", lineHeight: "1.8", textAlign: "center" }}>
        تفاصيل المنتج: <br />
        هذا المنتج من أفضل العناصر المتوفرة في متجر دكانتي.
      </p>
    </div>
  );
}
