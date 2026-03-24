import { useState } from "react";

const SignupModal = ({ show, onClose, onSignupSuccess }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  if (!show) return null;

  const register = async () => {
    if (!name || !email || !password) {
      alert("All fields required");
      return;
    }
    setLoading(true);

    const res = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (data.success) {
      if (onSignupSuccess) onSignupSuccess();
      onClose();
      alert("Registered successfully. Please login.");
    } else {
      alert(data.message || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal}>
        <button onClick={onClose} style={styles.closeBtn}>✕</button>

        <div style={styles.header}>
          <div style={styles.logoIcon}>🚀</div>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join E-Shop today</p>
        </div>

        <div style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Choose a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <button
            onClick={register}
            disabled={loading}
            style={{ ...styles.registerBtn, ...(loading ? styles.disabled : {}) }}
          >
            {loading ? "Creating Account..." : "Create Account →"}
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
    fontFamily: "inherit",
  },
  header: { textAlign: "center", marginBottom: 28 },
  logoIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    background: "linear-gradient(135deg, rgba(124,92,252,0.2), rgba(0,255,163,0.15))",
    border: "1px solid rgba(124,92,252,0.3)",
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
  registerBtn: {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #7c5cfc, #00ffa3)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
    marginTop: 4,
  },
  disabled: { opacity: 0.6, cursor: "not-allowed" },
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

export default SignupModal;
