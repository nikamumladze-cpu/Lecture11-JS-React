import React, { useState, useEffect } from "react";

const CartApp = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/carts/5")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  const updateQuantity = (id, delta) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  const removeProduct = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };

  if (loading) return <p>იტვირთება...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h2 style={{ borderBottom: "2px solid #333", paddingBottom: "10px" }}>
        კალათა
      </h2>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid #eee",
            padding: "15px 0",
            gap: "20px",
          }}>
          <div style={{ width: "80px", flexShrink: 0 }}>
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{
                width: "100%",
                height: "60px",
                objectFit: "cover",
                borderRadius: "5px",
              }}
            />
          </div>

          <div style={{ width: "250px", flexShrink: 0 }}>
            <p style={{ margin: 0, fontWeight: "bold", fontSize: "16px" }}>
              {product.title}
            </p>
            <p style={{ margin: 0, color: "#2ecc71", fontWeight: "600" }}>
              ${(product.price * product.quantity).toFixed(2)}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "150px",
              justifyContent: "center",
              flexShrink: 0,
            }}>
            <button
              onClick={() => updateQuantity(product.id, -1)}
              style={buttonStyle}>
              -
            </button>

            <span
              style={{
                minWidth: "30px",
                textAlign: "center",
                fontWeight: "bold",
              }}>
              {product.quantity}
            </span>

            <button
              onClick={() => updateQuantity(product.id, 1)}
              style={buttonStyle}>
              +
            </button>
          </div>

          <div style={{ flexGrow: 1, textAlign: "right" }}>
            <button
              onClick={() => removeProduct(product.id)}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                padding: "8px 15px",
                cursor: "pointer",
                borderRadius: "5px",
                fontWeight: "bold",
              }}>
              X
            </button>
          </div>
        </div>
      ))}

      {products.length > 0 && (
        <div style={{ marginTop: "20px", textAlign: "right" }}>
          <h3>
            სულ: $
            {products
              .reduce((acc, p) => acc + p.price * p.quantity, 0)
              .toFixed(2)}
          </h3>
        </div>
      )}
    </div>
  );
};

const buttonStyle = {
  width: "35px",
  height: "35px",
  backgroundColor: "#f0f0f0",
  border: "1px solid #ccc",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "20px",
  color: "#333",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "4px",
};

export default CartApp;
