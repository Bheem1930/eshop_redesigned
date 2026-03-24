import { useState } from "react";

const LoginModal = ({ show, onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  if (!show) return null;

  const login = async () => {
    if (!email || !password) {
      alert("Email and password required");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!data.success) {
        alert("Invalid login credentials");
        setLoading(false);
        return;
      }

      localStorage.setItem("role", data.role);
      if (data.role === "customer") {
        localStorage.setItem("email", email);
      }

      onLoginSuccess(data.role);
      onClose();
    } catch (error) {
      alert("Server error. Please try again.");
    }
    setLoading(false);
  };

  const handleKey = (e) => { if (e.key === "Enter") login(); };

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal}>
        {/* Close button */}
        <button onClick={onClose} style={styles.closeBtn}>✕</button>

        <div style={styles.header}>
          <div style={styles.logoIcon}>⚡</div>
          <h2 style={styles.title}>Sign In</h2>
          <p style={styles.subtitle}>Welcome back to E-Shop</p>
        </div>

        <div style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKey}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKey}
              style={styles.input}
            />
          </div>

          <button
            onClick={login}
            disabled={loading}
            style={{ ...styles.loginBtn, ...(loading ? styles.loginBtnDisabled : {}) }}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>

          <button onClick={onClose} style={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.75)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    padding: 24,
    animation: "fadeIn 0.2s ease",
  },
  modal: {
    position: "relative",
    width: "100%",
    maxWidth: 400,
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: "40px 32px",
    boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
    animation: "fadeInUp 0.3s ease",
  },
  closeBtn: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#8b92a8",
    fontSize: "0.85rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "inherit",
  },
  header: {
    textAlign: "center",
    marginBottom: 28,
  },
  logoIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,92,252,0.2))",
    border: "1px solid rgba(0,212,255,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    margin: "0 auto 16px",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.6rem",
    fontWeight: 800,
    color: "#e8eaf0",
    letterSpacing: "-0.02em",
    marginBottom: 6,
  },
  subtitle: { fontSize: "0.88rem", color: "#8b92a8" },
  form: { display: "flex", flexDirection: "column", gap: 16 },
  field: { display: "flex", flexDirection: "column", gap: 7 },
  label: {
    fontSize: "0.78rem",
    fontWeight: 600,
    color: "#8b92a8",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    background: "#111318",
    border: "1.5px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    color: "#e8eaf0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.93rem",
    outline: "none",
    boxSizing: "border-box",
  },
  loginBtn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
    marginTop: 4,
  },
  loginBtnDisabled: { opacity: 0.6, cursor: "not-allowed" },
  cancelBtn: {
    width: "100%",
    padding: "11px",
    background: "transparent",
    color: "#5a6175",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 10,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.88rem",
    cursor: "pointer",
  },
};

export default LoginModal;
