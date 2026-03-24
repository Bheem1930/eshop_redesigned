import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Bill() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.card}>
          {/* Success Animation Ring */}
          <div style={styles.successRing}>
            <div style={styles.successIcon}>✓</div>
          </div>

          <h1 style={styles.title}>Order Placed!</h1>
          <p style={styles.subtitle}>
            Thank you for shopping with E-Shop. Your order has been confirmed and will be delivered soon.
          </p>

          <div style={styles.billBox}>
            <div style={styles.billRow}>
              <span style={styles.billLabel}>Status</span>
              <span style={styles.statusBadge}>✓ Confirmed</span>
            </div>
            <div style={styles.billDivider} />
            <div style={styles.billRow}>
              <span style={styles.billLabel}>Delivery</span>
              <span style={{ color: "#00ffa3", fontWeight: 600, fontSize: "0.9rem" }}>FREE Express</span>
            </div>
            <div style={styles.billDivider} />
            <div style={styles.billRow}>
              <span style={{ ...styles.billLabel, color: "#e8eaf0", fontWeight: 700 }}>Total Charged</span>
              <span style={styles.totalAmt}>₹{state?.total}</span>
            </div>
          </div>

          <div style={styles.actions}>
            <button onClick={() => navigate("/orders")} style={styles.primaryBtn}>
              View My Orders
            </button>
            <button onClick={() => navigate("/products")} style={styles.secondaryBtn}>
              Shop More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0a0c10" },
  container: {
    maxWidth: 560,
    margin: "0 auto",
    padding: "80px 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "calc(100vh - 64px)",
  },
  card: {
    width: "100%",
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 24,
    padding: "48px 40px",
    textAlign: "center",
  },
  successRing: {
    width: 80,
    height: 80,
    borderRadius: "50%",
    border: "2px solid rgba(0,255,163,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 28px",
    boxShadow: "0 0 40px rgba(0,255,163,0.2)",
  },
  successIcon: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #00ffa3, #00d4ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#0a0c10",
    fontSize: "1.5rem",
    fontWeight: 800,
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#e8eaf0",
    letterSpacing: "-0.02em",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: "0.95rem",
    color: "#8b92a8",
    lineHeight: 1.6,
    marginBottom: 32,
  },
  billBox: {
    background: "#111318",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 14,
    padding: "20px 24px",
    marginBottom: 28,
    textAlign: "left",
  },
  billRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0" },
  billLabel: { fontSize: "0.88rem", color: "#8b92a8" },
  billDivider: { height: 1, background: "rgba(255,255,255,0.05)", margin: "8px 0" },
  statusBadge: {
    padding: "3px 10px",
    borderRadius: 100,
    background: "rgba(0,255,163,0.1)",
    border: "1px solid rgba(0,255,163,0.2)",
    color: "#00ffa3",
    fontSize: "0.78rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  totalAmt: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.4rem",
    color: "#00ffa3",
  },
  actions: { display: "flex", flexDirection: "column", gap: 10 },
  primaryBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
  },
  secondaryBtn: {
    width: "100%",
    padding: "12px",
    background: "transparent",
    color: "#8b92a8",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    cursor: "pointer",
  },
};

export default Bill;
