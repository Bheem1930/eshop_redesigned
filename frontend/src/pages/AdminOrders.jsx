import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/admin/orders")
      .then(res => res.json())
      .then(data => { setOrders(data); setLoading(false); });
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.pageHeader}>
          <div>
            <span style={styles.eyebrow}>Admin Panel</span>
            <h1 style={styles.pageTitle}>All Orders</h1>
          </div>
          <div style={styles.headerRight}>
            <div style={styles.countBadge}>{orders.length} orders</div>
            <button onClick={() => navigate("/admin")} style={styles.backBtn}>
              ← Dashboard
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div style={styles.center}>
            <div style={styles.spinner} />
            <p style={{ color: "#5a6175", marginTop: 12 }}>Loading orders...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && orders.length === 0 && (
          <div style={styles.empty}>
            <span style={{ fontSize: 56 }}>📋</span>
            <h3 style={styles.emptyTitle}>No orders yet</h3>
            <p style={{ color: "#5a6175" }}>Customer orders will appear here once placed.</p>
          </div>
        )}

        {/* Orders Table */}
        {!loading && orders.length > 0 && (
          <div style={styles.tableWrap}>
            <div style={styles.tableHeader}>
              <span style={styles.th}>#</span>
              <span style={styles.th}>Customer</span>
              <span style={styles.th}>Date</span>
              <span style={styles.th}>Total</span>
              <span style={styles.th}>Status</span>
            </div>

            {orders.map((o, i) => (
              <div key={i} style={styles.tableRow}>
                <span style={styles.orderNum}>#{String(i + 1).padStart(3, "0")}</span>

                <div style={styles.customerCell}>
                  <div style={styles.avatar}>
                    {o.email ? o.email[0].toUpperCase() : "?"}
                  </div>
                  <span style={styles.emailText}>{o.email}</span>
                </div>

                <span style={styles.dateText}>
                  {new Date(o.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                  })}
                </span>

                <div style={styles.priceCell}>
                  <span style={styles.rupee}>₹</span>
                  <span style={styles.priceVal}>{o.total}</span>
                </div>

                <span style={styles.statusBadge}>✓ Completed</span>
              </div>
            ))}
          </div>
        )}

        {/* Summary Footer */}
        {!loading && orders.length > 0 && (
          <div style={styles.summaryBar}>
            <div style={styles.summaryItem}>
              <span style={styles.summaryLabel}>Total Orders</span>
              <span style={styles.summaryVal}>{orders.length}</span>
            </div>
            <div style={styles.summaryDivider} />
            <div style={styles.summaryItem}>
              <span style={styles.summaryLabel}>Total Revenue</span>
              <span style={{ ...styles.summaryVal, color: "#00ffa3" }}>
                ₹{orders.reduce((sum, o) => sum + (o.total || 0), 0).toLocaleString()}
              </span>
            </div>
            <div style={styles.summaryDivider} />
            <div style={styles.summaryItem}>
              <span style={styles.summaryLabel}>Avg. Order Value</span>
              <span style={styles.summaryVal}>
                ₹{orders.length > 0
                  ? Math.round(orders.reduce((s, o) => s + (o.total || 0), 0) / orders.length).toLocaleString()
                  : 0}
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0a0c10" },
  container: { maxWidth: 1100, margin: "0 auto", padding: "40px 32px" },

  pageHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 36,
    flexWrap: "wrap",
    gap: 16,
  },
  eyebrow: {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    color: "#7c5cfc",
    marginBottom: 6,
  },
  pageTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2.4rem",
    fontWeight: 800,
    color: "#e8eaf0",
    letterSpacing: "-0.03em",
  },
  headerRight: { display: "flex", gap: 12, alignItems: "center" },
  countBadge: {
    padding: "8px 18px",
    borderRadius: 100,
    background: "rgba(124,92,252,0.1)",
    border: "1px solid rgba(124,92,252,0.25)",
    color: "#7c5cfc",
    fontSize: "0.85rem",
    fontWeight: 600,
  },
  backBtn: {
    padding: "10px 20px",
    background: "rgba(0,212,255,0.08)",
    border: "1px solid rgba(0,212,255,0.2)",
    color: "#00d4ff",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: "0.85rem",
    cursor: "pointer",
  },

  center: { textAlign: "center", padding: "80px 0" },
  spinner: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "3px solid rgba(0,212,255,0.15)",
    borderTopColor: "#00d4ff",
    animation: "spin 0.8s linear infinite",
    margin: "0 auto",
  },
  empty: { textAlign: "center", padding: "80px 0" },
  emptyTitle: {
    fontFamily: "'Syne', sans-serif",
    color: "#e8eaf0",
    fontSize: "1.4rem",
    margin: "16px 0 8px",
  },

  tableWrap: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 20,
  },
  tableHeader: {
    display: "grid",
    gridTemplateColumns: "60px 1fr 180px 140px 140px",
    padding: "14px 24px",
    background: "#111318",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    gap: 16,
  },
  th: {
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: "#5a6175",
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "60px 1fr 180px 140px 140px",
    padding: "16px 24px",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    alignItems: "center",
    gap: 16,
    transition: "background 0.15s ease",
  },
  orderNum: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.85rem",
    color: "#5a6175",
  },
  customerCell: { display: "flex", alignItems: "center", gap: 12 },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#0a0c10",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "0.85rem",
    flexShrink: 0,
  },
  emailText: { fontSize: "0.9rem", color: "#e8eaf0", fontWeight: 500 },
  dateText: { fontSize: "0.85rem", color: "#8b92a8" },
  priceCell: { display: "flex", alignItems: "baseline", gap: 2 },
  rupee: { fontSize: "0.8rem", color: "#00ffa3", fontWeight: 500 },
  priceVal: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1rem",
    color: "#00ffa3",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "4px 12px",
    borderRadius: 100,
    background: "rgba(0,255,163,0.08)",
    border: "1px solid rgba(0,255,163,0.2)",
    color: "#00ffa3",
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    width: "fit-content",
  },

  summaryBar: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: "20px 32px",
    display: "flex",
    alignItems: "center",
    gap: 32,
  },
  summaryItem: { display: "flex", flexDirection: "column", gap: 4 },
  summaryLabel: {
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#5a6175",
    fontWeight: 600,
  },
  summaryVal: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.3rem",
    color: "#e8eaf0",
  },
  summaryDivider: {
    width: 1,
    height: 40,
    background: "rgba(255,255,255,0.07)",
  },
};

export default AdminOrders;
