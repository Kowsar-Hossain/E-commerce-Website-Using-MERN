import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ darkMode }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const bgColor = darkMode ? "#0f172a" : "#e0f2fe";
  const cardColor = darkMode ? "#1e293b" : "#fff";
  const textColor = darkMode ? "#f8fafc" : "#1e3a8a";
  const inputBg = darkMode ? "#334155" : "#fff";
  const inputBorder = darkMode ? "#64748b" : "#3b82f6";
  const highlightColor = darkMode ? "#0ea5e9" : "#2563eb";

  const handleLogin = (e) => {
    e.preventDefault();
    // Here you can handle your login logic
    alert(`Logged in as: ${email}`);
    navigate("/"); // redirect to homepage
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: bgColor,
        padding: 24,
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          background: cardColor,
          padding: 40,
          borderRadius: 12,
          boxShadow: darkMode
            ? "0 4px 12px rgba(0,0,0,0.5)"
            : "0 2px 8px rgba(0,0,0,0.1)",
          width: 350,
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: 20, color: highlightColor }}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: 12,
            marginBottom: 16,
            borderRadius: 8,
            border: `1px solid ${inputBorder}`,
            background: inputBg,
            color: textColor,
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: 12,
            marginBottom: 16,
            borderRadius: 8,
            border: `1px solid ${inputBorder}`,
            background: inputBg,
            color: textColor,
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 8,
            border: "none",
            backgroundColor: highlightColor,
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Login
        </button>

        <p style={{ marginTop: 16, fontSize: 0.9, color: textColor }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{ color: highlightColor, cursor: "pointer" }}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
