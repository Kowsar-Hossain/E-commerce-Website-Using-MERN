import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [addedItem, setAddedItem] = useState(null); // for animation

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlist(stored);

    const handler = () => {
      const updated = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishlist(updated);
    };

    window.addEventListener("wishlistUpdated", handler);
    return () => window.removeEventListener("wishlistUpdated", handler);
  }, []);

  const removeFromWishlist = (id) => {
    let updated = wishlist.filter((item) => item._id !== id);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    setWishlist(updated);
    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exists = cart.find((item) => item._id === product._id);
    if (exists) exists.qty += 1;
    else
      cart.push({
        _id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: 1,
      });

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    // 🔥 Trigger animation
    setAddedItem(product._id);
    setTimeout(() => setAddedItem(null), 600);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ fontSize: 28, marginBottom: 20 }}>💖 My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p style={{ fontSize: 18 }}>Your wishlist is empty!</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {wishlist.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 12,
                padding: 16,
                textAlign: "center",
                background: "#fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              }}
            >
              <img
                src={item.image || "/img/placeholder.png"}
                alt={item.name}
                style={{
                  width: "100%",
                  height: 200,
                  objectFit: "cover",
                  borderRadius: 10,
                }}
              />
              <h3 style={{ margin: "12px 0", fontSize: 20 }}>{item.name}</h3>
              <div style={{ color: "#555", fontSize: 15 }}>{item.brand}</div>
              <div
                style={{
                  fontWeight: 700,
                  margin: "12px 0",
                  fontSize: 18,
                  color: "#2563eb",
                }}
              >
                {item.price} BDT
              </div>

              {/* --- Buttons in one line --- */}
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginTop: 12,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    background: addedItem === item._id ? "#22c55e" : "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "8px 14px",
                    cursor: "pointer",
                    fontWeight: 600,
                    transform: addedItem === item._id ? "scale(1.1)" : "scale(1)",
                    transition: "all 0.3s ease",
                  }}
                >
                  {addedItem === item._id ? "Added!" : "Add to Cart 🛒"}
                </button>

                <Link
                  to={`/product/${item._id}`}
                  style={{
                    background: "#10b981",
                    color: "#fff",
                    borderRadius: 6,
                    padding: "8px 14px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  View 👀
                </Link>

                <button
                  onClick={() => removeFromWishlist(item._id)}
                  style={{
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "8px 14px",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Remove ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
