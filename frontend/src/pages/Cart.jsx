import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  useEffect(() => {
    fetch(`http://localhost:5000/cart/${email}`)
      .then(res => res.json())
      .then(data => { setCart(data); setLoading(false); });
  }, [email]);

  const total = cart.reduce((sum, item) => sum + item.product.price, 0);

  const buyNow = async () => {
    const res = await fetch("http://localhost:5000/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, items: cart, total })
    });

    const data = await res.json();
    if (data.success) {
      navigate("/bill", { state: { total } });
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <span style={styles.eyebrow}>Shopping</span>
          <h1 style={styles.title}>Your Cart</h1>
        </div>

        {loading ? (
          <div style={styles.center}><p style={{ color: "#5a6175" }}>Loading cart...</p></div>
        ) : cart.length === 0 ? (
          <div style={styles.empty}>
            <span style={{ fontSize: 56 }}>🛒</span>
            <h3 style={styles.emptyTitle}>Your cart is empty</h3>
            <p style={{ color: "#5a6175", marginBottom: 24 }}>Browse products and add items to get started.</p>
            <button onClick={() => navigate("/products")} style={styles.shopBtn}>
              Browse Products →
            </button>
          </div>
        ) : (
          <div style={styles.layout}>
            {/* Cart items */}
            <div style={styles.itemsList}>
              {cart.map((c, i) => (
                <div key={i} style={styles.cartItem}>
                  <img
                    src={c.product.image}
                    alt={c.product.name}
                    style={styles.itemImg}
                  />
                  <div style={styles.itemInfo}>
                    <h3 style={styles.itemName}>{c.product.name}</h3>
                    <span style={styles.itemBadge}>Electronics</span>
                  </div>
                  <div style={styles.itemPrice}>
                    <span style={styles.rupee}>₹</span>
                    <span style={styles.amount}>{c.product.price}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={styles.summary}>
              <h3 style={styles.summaryTitle}>Order Summary</h3>

              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Subtotal ({cart.length} items)</span>
                <span style={styles.summaryValue}>₹{total}</span>
              </div>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Delivery</span>
                <span style={{ color: "#00ffa3", fontWeight: 600 }}>FREE</span>
              </div>
              <div style={styles.divider} />
              <div style={styles.summaryRow}>
                <span style={{ ...styles.summaryLabel, color: "#e8eaf0", fontWeight: 700 }}>Total</span>
                <span style={styles.totalAmount}>₹{total}</span>
              </div>

              <button onClick={buyNow} style={styles.buyBtn}>
                Place Order →
              </button>

              <button onClick={() => navigate("/products")} style={styles.continueBtn}>
                ← Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0a0c10" },
  container: { maxWidth: 1280, margin: "0 auto", padding: "48px 32px" },
  header: { marginBottom: 40 },
  eyebrow: {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    color: "#00d4ff",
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
  shopBtn: {
    padding: "12px 28px",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "1fr 360px",
    gap: 32,
    alignItems: "start",
  },
  itemsList: { display: "flex", flexDirection: "column", gap: 12 },
  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: "16px 20px",
    transition: "all 0.2s ease",
  },
  itemImg: { width: 60, height: 60, borderRadius: 10, objectFit: "cover", background: "#111318" },
  itemInfo: { flex: 1 },
  itemName: { fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 600, color: "#e8eaf0", marginBottom: 6 },
  itemBadge: {
    padding: "2px 8px",
    borderRadius: 100,
    fontSize: "0.7rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    background: "rgba(0,212,255,0.08)",
    color: "#00d4ff",
    border: "1px solid rgba(0,212,255,0.15)",
  },
  itemPrice: { display: "flex", alignItems: "baseline", gap: 2 },
  rupee: { fontSize: "0.85rem", color: "#00ffa3", fontWeight: 500 },
  amount: { fontSize: "1.15rem", fontWeight: 700, color: "#00ffa3", fontFamily: "'Syne', sans-serif" },
  summary: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: "28px 24px",
    position: "sticky",
    top: 80,
  },
  summaryTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.2rem",
    fontWeight: 700,
    color: "#e8eaf0",
    marginBottom: 20,
    paddingBottom: 16,
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },
  summaryRow: { display: "flex", justifyContent: "space-between", marginBottom: 12 },
  summaryLabel: { fontSize: "0.9rem", color: "#8b92a8" },
  summaryValue: { fontSize: "0.9rem", color: "#e8eaf0", fontWeight: 500 },
  divider: { height: 1, background: "rgba(255,255,255,0.06)", margin: "16px 0" },
  totalAmount: { fontSize: "1.3rem", fontWeight: 800, color: "#00ffa3", fontFamily: "'Syne', sans-serif" },
  buyBtn: {
    width: "100%",
    padding: "14px",
    marginTop: 20,
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    marginBottom: 10,
  },
  continueBtn: {
    width: "100%",
    padding: "11px",
    background: "transparent",
    color: "#8b92a8",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.88rem",
    cursor: "pointer",
  },
};

export default Cart;
