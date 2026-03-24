import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
        alert("Invalid login");
        setLoading(false);
        return;
      }

      localStorage.setItem("role", data.role);

      if (data.role === "customer") {
        localStorage.setItem("email", email);
        navigate("/products");
      } else {
        navigate("/admin");
      }
    } catch (err) {
      alert("Server error");
    }
    setLoading(false);
  };

  const handleKey = (e) => { if (e.key === "Enter") login(); };

  return (
    <div style={styles.page}>
      <div style={styles.glowBg} />

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.logo}>⚡</div>
          <h2 style={styles.title}>Welcome back</h2>
          <p style={styles.subtitle}>Sign in to your E-Shop account</p>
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
              className="eshop-input"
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
              className="eshop-input"
              style={styles.input}
            />
          </div>

          <button
            onClick={login}
            disabled={loading}
            style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnLoading : {}) }}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>

          <div style={styles.footer}>
            <span style={styles.footerText}>Don't have an account?</span>
            <button onClick={() => navigate("/register")} style={styles.linkBtn}>
              Register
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
    background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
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
    animation: "fadeInUp 0.5s ease",
  },
  cardHeader: {
    textAlign: "center",
    marginBottom: 32,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 16,
    background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,92,252,0.2))",
    border: "1px solid rgba(0,212,255,0.3)",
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
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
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
    color: "#00d4ff",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.88rem",
    fontWeight: 600,
    cursor: "pointer",
    padding: 0,
  },
};

export default Login;
