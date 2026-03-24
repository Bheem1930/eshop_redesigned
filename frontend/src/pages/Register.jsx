import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      alert("Registered successfully. Please login.");
      navigate("/");
    } else {
      alert(data.message || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.glowBg} />

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.logo}>🚀</div>
          <h2 style={styles.title}>Create account</h2>
          <p style={styles.subtitle}>Join E-Shop and start shopping today</p>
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
            style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnLoading : {}) }}
          >
            {loading ? "Creating Account..." : "Create Account →"}
          </button>

          <div style={styles.footer}>
            <span style={styles.footerText}>Already have an account?</span>
            <button onClick={() => navigate("/login")} style={styles.linkBtn}>
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0c10",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    padding: 24,
  },
  glowBg: {
    position: "absolute",
    width: 600,
    height: 600,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(124,92,252,0.08) 0%, transparent 70%)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
  },
  card: {
    position: "relative",
    width: "100%",
    maxWidth: 420,
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: "40px 36px",
    boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
  },
  cardHeader: {
    textAlign: "center",
    marginBottom: 32,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 16,
    background: "linear-gradient(135deg, rgba(124,92,252,0.2), rgba(0,255,163,0.15))",
    border: "1px solid rgba(124,92,252,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.6rem",
    margin: "0 auto 20px",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.7rem",
    fontWeight: 800,
    color: "#e8eaf0",
    letterSpacing: "-0.02em",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: "0.9rem",
    color: "#8b92a8",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  label: {
    fontSize: "0.83rem",
    fontWeight: 600,
    color: "#8b92a8",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  input: {
    width: "100%",
    padding: "13px 16px",
    background: "#111318",
    border: "1.5px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    color: "#e8eaf0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    outline: "none",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },
  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #7c5cfc, #00ffa3)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: 4,
  },
  submitBtnLoading: {
    opacity: 0.6,
    cursor: "not-allowed",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  footerText: {
    fontSize: "0.88rem",
    color: "#5a6175",
  },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#7c5cfc",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.88rem",
    fontWeight: 600,
    cursor: "pointer",
    padding: 0,
  },
};

export default Register;
