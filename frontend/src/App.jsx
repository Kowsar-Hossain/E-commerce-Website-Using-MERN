import { Outlet, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function App() {
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Update cart & wishlist counts globally
  useEffect(() => {
    const updateCounts = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.reduce((sum, item) => sum + item.qty, 0));

      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishlistCount(wishlist.length);
    };

    window.updateCartCount = updateCounts;
    window.updateWishlistCount = updateCounts;

    updateCounts();

    window.addEventListener("cartUpdated", updateCounts);
    window.addEventListener("wishlistUpdated", updateCounts);

    return () => {
      window.removeEventListener("cartUpdated", updateCounts);
      window.removeEventListener("wishlistUpdated", updateCounts);
    };
  }, [location]);

  const navLinkStyle = (path) => ({
    textDecoration: "none",
    color: location.pathname === path ? "#fff" : darkMode ? "#f8fafc" : "#1e3a8a",
    backgroundColor: location.pathname === path ? "#1e3a8a" : "transparent",
    fontWeight: location.pathname === path ? "bold" : "500",
    padding: "10px 16px",
    borderRadius: 10,
    transition: "all 0.3s ease",
    position: "relative",
  });

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: 1400,
        margin: "0 auto",
        padding: "0 16px",
        background: darkMode ? "#0f172a" : "#fff",
        color: darkMode ? "#f8fafc" : "#111",
      }}
    >
      {/* Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 20px",
          borderBottom: "2px solid #1e3a8a",
          background: darkMode
            ? "linear-gradient(90deg, #1e293b, #0f172a)"
            : "linear-gradient(90deg, #e0f2fe, #f0f8ff)",
          flexWrap: "wrap",
          gap: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          backdropFilter: "blur(8px)",
          borderRadius: 12,
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", color: "#1e3a8a" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "1.8rem",
              fontWeight: "bold",
              letterSpacing: "-0.5px",
              color: darkMode ? "#f8fafc" : "#1e3a8a",
            }}
          >
            🛍️ Pookie Shop
          </h1>
        </Link>

        {/* Hamburger (Mobile) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "transparent",
            border: "none",
            fontSize: 28,
            cursor: "pointer",
            color: darkMode ? "#f8fafc" : "#1e3a8a",
          }}
          className="menu-btn"
        >
          ☰
        </button>

        {/* Navigation */}
        <nav
          style={{
            display: menuOpen ? "flex" : "flex",
            gap: 12,
            alignItems: "center",
            flexWrap: "wrap",
            transition: "all 0.3s",
          }}
          className="nav-links"
        >
          <Link to="/" style={navLinkStyle("/")}>
            Home
          </Link>

          {/* Swapped Wishlist & About */}
          <Link
            to="/wishlist"
            style={{
              ...navLinkStyle("/wishlist"),
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            Wishlist
            {wishlistCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -6,
                  right: -10,
                  backgroundColor: "#ef4444",
                  color: "#fff",
                  fontSize: 12,
                  minWidth: 20,
                  height: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 6px",
                  borderRadius: "50%",
                  fontWeight: "bold",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                  animation: "pop 0.3s ease",
                }}
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link to="/about" style={navLinkStyle("/about")}>
            About
          </Link>

          <Link
            to="/cart"
            style={{
              ...navLinkStyle("/cart"),
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            🛒 Cart
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -6,
                  right: -10,
                  backgroundColor: "#e60023",
                  color: "#fff",
                  fontSize: 12,
                  minWidth: 20,
                  height: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 6px",
                  borderRadius: "50%",
                  fontWeight: "bold",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                  animation: "pop 0.3s ease",
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              border: "none",
              backgroundColor: darkMode ? "#f8fafc" : "#1e3a8a",
              color: darkMode ? "#1e3a8a" : "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </nav>
      </header>

      {/* Main content */}
      <main style={{ marginTop: 24, minHeight: "70vh" }}>
        <Outlet />
      </main>
{/* Compact Footer with Links and Social Icons */}
<footer
  style={{
    marginTop: 30,
    padding: "20px 16px",
    borderTop: "1px solid #1e3a8a",
    background: darkMode
      ? "linear-gradient(90deg, #0f172a, #1e293b)"
      : "linear-gradient(90deg, #f0f8ff, #e0f2fe)",
    borderRadius: 6,
    color: darkMode ? "#f8fafc" : "#111",
    boxShadow: "0 -1px 4px rgba(0,0,0,0.06)",
    fontSize: 12,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
  }}
>
  {/* Page Links in a Row */}
  <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
    <Link to="/" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", textDecoration: "none" }}>Home</Link>
    <Link to="/about" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", textDecoration: "none" }}>About</Link>
    <Link to="/wishlist" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", textDecoration: "none" }}>Wishlist</Link>
    <Link to="/cart" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", textDecoration: "none" }}>Cart</Link>
    <Link to="/contact" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", textDecoration: "none" }}>Contact</Link>
  </div>

  {/* Social Media Icons */}
  <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", fontSize: 14 }}>📘</a>
    <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", fontSize: 14 }}>🐦</a>
    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", fontSize: 14 }}>📸</a>
    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: darkMode ? "#f8fafc" : "#1e3a8a", fontSize: 14 }}>🔗</a>
  </div>

  {/* Copyright */}
  <div style={{ marginTop: 4, fontSize: 10, textAlign: "center" }}>
    © {new Date().getFullYear()} Pookie Shop. All rights reserved.
  </div>
</footer>



      <style>{`
        @keyframes pop {
          0% { transform: scale(0.7); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        @media (max-width: 768px) {
          .menu-btn { display: block; }
          .nav-links {
            display: ${menuOpen ? "flex" : "none"} !important;
            flex-direction: column;
            width: 100%;
            background: ${darkMode ? "#1e293b" : "#f0f8ff"};
            padding: 12px;
            border-radius: 8px;
          }
          .nav-links a, .nav-links button { width: 100%; text-align: center; }
        }
      `}</style>
    </div>
  );
}
