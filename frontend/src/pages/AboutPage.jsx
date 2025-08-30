// src/pages/About.jsx
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function About({ darkMode }) {
  const navigate = useNavigate();
  useEffect(() => window.scrollTo(0, 0), []);

  // Light Palette
  const bgColor = darkMode ? "#F8FAFC" : "#D9EAFD"; // page background
  const cardColor = darkMode ? "#BCCCDC" : "#9AA6B2"; // card backgrounds
  const highlightColor = darkMode ? "#9AA6B2" : "#BCCCDC"; // CTA buttons
  const textColor = "#1E293B"; // dark text for readability
  const subTextColor = "#334155"; // slightly lighter for subtext

  const features = [
    { icon: "✅", title: "Quality Products", desc: "We handpick items from trusted suppliers to ensure premium quality." },
    { icon: "🚚", title: "Fast Delivery", desc: "Get your orders delivered quickly to your doorstep." },
    { icon: "💳", title: "Secure Payments", desc: "Pay safely using encrypted gateways with full confidence." },
    { icon: "📞", title: "24/7 Support", desc: "Our team is always ready to assist you anytime." },
  ];

  const reviews = [
    { name: "Rifat H.", text: "Amazing products and super fast delivery!" },
    { name: "Tania S.", text: "Customer support is excellent, very responsive." },
    { name: "Arif K.", text: "High quality items, worth every taka." },
  ];

  return (
    <div style={{ padding: "24px", background: bgColor, minHeight: "90vh", color: textColor, fontFamily: "system-ui, sans-serif" }}>
      
      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: "60px 20px",
          background: darkMode 
            ? "linear-gradient(135deg, #F8FAFC, #BCCCDC)"  
            : "linear-gradient(135deg, #D9EAFD, #9AA6B2)",
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          transition: "all 0.3s ease",
          color: textColor
        }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: 16, color: textColor }}>🛒 Welcome to MyShop</h1>
        <p style={{ maxWidth: 700, margin: "0 auto", fontSize: "1.1rem", lineHeight: 1.7, color: subTextColor }}>
          At <b>MyShop</b>, we bring you the latest fashion, electronics, gadgets, and home essentials all in one place. Fast delivery, secure payments, and a smooth shopping experience await you.
        </p>
        <button
          style={{
            marginTop: 24,
            padding: "12px 28px",
            borderRadius: 8,
            border: "none",
            backgroundColor: highlightColor,
            color: textColor,
            fontWeight: "bold",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            transition: "transform 0.2s, background-color 0.2s",
          }}
          onClick={() => navigate("/")}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.backgroundColor = "#BCCCDC";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.backgroundColor = highlightColor;
          }}
        >
          Explore Products 🛍️
        </button>
      </section>

      {/* Features Section */}
      <section style={{ marginTop: 50 }}>
        <h2 style={{ textAlign: "center", fontSize: "1.8rem", fontWeight: "bold", marginBottom: 20, color: textColor }}>Why Choose Us? 🌟</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {features.map((item, i) => (
            <div
              key={i}
              style={{
                background: cardColor,
                borderRadius: 12,
                padding: 24,
                textAlign: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                transition: "transform 0.3s, box-shadow 0.3s, border 0.3s",
                cursor: "pointer",
                border: "1px solid transparent",
                color: textColor
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.border = `1px solid ${highlightColor}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.border = "1px solid transparent";
              }}
            >
              <div style={{ fontSize: "2.2rem", marginBottom: 12 }}>{item.icon}</div>
              <h3 style={{ margin: "10px 0", fontWeight: "bold", color: textColor }}>{item.title}</h3>
              <p style={{ fontSize: "0.95rem", color: subTextColor }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section style={{ marginTop: 60, textAlign: "center" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", color: textColor }}>📖 Our Story</h2>
        <p style={{ maxWidth: 750, margin: "20px auto", fontSize: "1rem", lineHeight: 1.7, color: subTextColor }}>
          MyShop started with a mission to make online shopping accessible for everyone in Bangladesh. We focus on customer trust, quality products, and hassle-free returns. Thousands of happy customers shop with us every month!
        </p>
        <button
          style={{
            marginTop: 20,
            padding: "12px 28px",
            borderRadius: 8,
            border: "none",
            backgroundColor: highlightColor,
            color: textColor,
            fontWeight: "bold",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            transition: "transform 0.2s, background-color 0.2s",
          }}
          onClick={() => navigate("/")}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          Shop Now 🛒
        </button>
      </section>

      {/* Customer Reviews */}
      <section style={{ marginTop: 60 }}>
        <h2 style={{ textAlign: "center", fontSize: "1.8rem", fontWeight: "bold", color: textColor }}>💬 Customer Reviews</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginTop: 20 }}>
          {reviews.map((review, i) => (
            <div
              key={i}
              style={{
                background: cardColor,
                padding: 20,
                borderRadius: 12,
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                transition: "transform 0.3s",
                color: textColor
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <p style={{ fontSize: "0.95rem", color: subTextColor }}>“{review.text}”</p>
              <strong style={{ display: "block", marginTop: 10, color: textColor }}>{review.name}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
