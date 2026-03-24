import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const email = localStorage.getItem("email");

  useEffect(() => {
    fetch(`http://localhost:5000/orders/${email}`)
      .then(res => res.json())
      .then(data => { setOrders(data); setLoading(false); });
  }, [email]);

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <span style={styles.eyebrow}>History</span>
          <h1 style={styles.title}>My Orders</h1>
        </div>

        {loading ? (
          <div style={styles.center}><p style={{ color: "#5a6175" }}>Loading orders...</p></div>
        ) : orders.length === 0 ? (
          <div style={styles.empty}>
            <span style={{ fontSize: 56 }}>📋</span>
            <h3 style={styles.emptyTitle}>No orders yet</h3>
            <p style={{ color: "#5a6175" }}>Your order history will appear here.</p>
          </div>
        ) : (
          <div style={styles.list}>
            {orders.map((o, i) => (
              <div key={i} style={styles.orderCard}>
                <div style={styles.orderHeader}>
                  <div>
                    <span style={styles.orderNum}>Order #{String(i + 1).padStart(3, "0")}</span>
                    <p style={styles.orderDate}>{new Date(o.date).toLocaleString()}</p>
                  </div>
                  <div style={styles.orderTotal}>
                    <span style={styles.totalLabel}>Total</span>
                    <span style={styles.totalVal}>₹{o.total}</span>
                  </div>
                </div>

                <div style={styles.orderDivider} />

                <div style={styles.itemsWrap}>
                  <p style={styles.itemsLabel}>Items ordered:</p>
                  <div style={styles.itemsList}>
                    {o.items.map((it, idx) => (
                      <span key={idx} style={styles.itemChip}>
                        {it.product.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={styles.statusRow}>
                  <span style={styles.statusBadge}>✓ Delivered</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0a0c10" },
  container: { maxWidth: 900, margin: "0 auto", padding: "48px 32px" },
  header: { marginBottom: 40 },
  eyebrow: {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    color: "#00ffa3",
    marginBottom: 6,
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2.4rem",
    fontWeight: 800,
    color: "#e8eaf0",
    letterSpacing: "-0.03em",
  },
  center: { textAlign: "center", padding: "80px 0" },
  empty: { textAlign: "center", padding: "80px 0" },
  emptyTitle: { fontFamily: "'Syne', sans-serif", color: "#e8eaf0", fontSize: "1.5rem", margin: "16px 0 8px" },
  list: { display: "flex", flexDirection: "column", gap: 20 },
  orderCard: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    padding: "24px 28px",
    transition: "all 0.2s ease",
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  orderNum: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1.05rem",
    color: "#e8eaf0",
  },
  orderDate: {
    fontSize: "0.82rem",
    color: "#5a6175",
    marginTop: 4,
  },
  orderTotal: { textAlign: "right" },
  totalLabel: { display: "block", fontSize: "0.75rem", color: "#5a6175", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 },
  totalVal: { fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.4rem", color: "#00ffa3" },
  orderDivider: { height: 1, background: "rgba(255,255,255,0.06)", margin: "16px 0" },
  itemsWrap: {},
  itemsLabel: { fontSize: "0.8rem", color: "#5a6175", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 },
  itemsList: { display: "flex", flexWrap: "wrap", gap: 8 },
  itemChip: {
    padding: "5px 12px",
    borderRadius: 100,
    background: "rgba(0,212,255,0.07)",
    border: "1px solid rgba(0,212,255,0.15)",
    color: "#00d4ff",
    fontSize: "0.82rem",
    fontWeight: 500,
  },
  statusRow: { marginTop: 16, display: "flex", justifyContent: "flex-end" },
  statusBadge: {
    padding: "4px 14px",
    borderRadius: 100,
    background: "rgba(0,255,163,0.1)",
    border: "1px solid rgba(0,255,163,0.2)",
    color: "#00ffa3",
    fontSize: "0.78rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
};

export default Orders;
