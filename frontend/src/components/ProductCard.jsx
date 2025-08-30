import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ProductCard({ p }) {
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);

  // Check if product is in wishlist on mount
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWish(wishlist.some(item => item._id === p._id));
  }, [p._id]);

  // Add to cart
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exists = cart.find(item => item._id === p._id);
    if (exists) exists.qty += 1;
    else
      cart.push({
        _id: p._id,
        name: p.name,
        price: p.price,
        image: p.images?.[0],
        qty: 1,
      });

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    window.updateCartCount?.();

    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  // Add/Remove wishlist
  const toggleWishlist = () => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const exists = wishlist.find(item => item._id === p._id);

    if (exists) {
      wishlist = wishlist.filter(item => item._id !== p._id);
      setWish(false);
    } else {
      wishlist.push({
        _id: p._id,
        name: p.name,
        price: p.price,
        image: p.images?.[0],
        brand: p.brand,
      });
      setWish(true);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  return (
    <div
      className="card"
      style={{
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "var(--card-bg)",
        color: "var(--card-text)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={p.images?.[0] || "/img/placeholder.png"}
          alt={p.name}
          style={{
            width: "100%",
            height: 180,
            objectFit: "cover",
            borderRadius: "8px 8px 0 0",
          }}
        />

        {p.stock === 0 && (
          <span
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              backgroundColor: "#ef4444",
              color: "#fff",
              padding: "4px 8px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Out of Stock
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={toggleWishlist}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            background: wish ? "#ef4444" : "#fff",
            border: "1px solid #ef4444",
            borderRadius: "50%",
            width: 36,
            height: 36,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            color: wish ? "#fff" : "#ef4444",
            transition: "all 0.3s ease",
          }}
        >
          ♥
        </button>
      </div>

      <div style={{ padding: 16 }}>
        <h3 style={{ margin: "8px 0", fontSize: 18 }}>{p.name}</h3>
        <div style={{ opacity: 0.7, fontSize: 14 }}>{p.brand}</div>
        <div style={{ fontWeight: 700, marginTop: 8, fontSize: 16 }}>
          {p.price} BDT
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 12,
            flexWrap: "wrap",
          }}
        >
          {/* Add to Cart Button */}
          <button
            onClick={addToCart}
            disabled={p.stock === 0}
            style={{
              flex: 1,
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              background: p.stock === 0 ? "#9ca3af" : "linear-gradient(90deg,#34d399,#10b981)",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              cursor: p.stock === 0 ? "not-allowed" : "pointer",
              transform: added ? "scale(1.05)" : "scale(1)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = added ? "scale(1.05)" : "scale(1)")}
          >
            {added ? "Added!" : "Add to Cart"}
          </button>

          {/* View Button */}
          <Link
            to={`/product/${p._id}`}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              background: "linear-gradient(90deg,#3b82f6,#1d4ed8)",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(59,130,246,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
