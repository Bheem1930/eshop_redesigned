import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("products");
  const [adding, setAdding] = useState(false);
  const [stats, setStats] = useState({ totalProducts: 0, totalOrders: 0, totalCustomers: 0, totalRevenue: 0 });
  const [statsLoading, setStatsLoading] = useState(true);
  const navigate = useNavigate();

  const loadProducts = async () => {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();
    setProducts(data);
  };

  const loadStats = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin/stats");
      const data = await res.json();
      setStats(data);
    } catch (e) {
      console.error("Failed to load stats");
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    loadStats();
  }, []);

  const addProduct = async () => {
    if (!name || !price || !image) {
      alert("All fields required");
      return;
    }
    setAdding(true);
    const res = await fetch("http://localhost:5000/admin/add-product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, image })
    });

    const data = await res.json();
    if (data.success) {
      setName(""); setPrice(""); setImage("");
      loadProducts();
    } else {
      alert("Error adding product");
    }
    setAdding(false);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await fetch(`http://localhost:5000/admin/product/${id}`, { method: "DELETE" });
    loadProducts();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>

        {/* Page Header */}
        <div style={styles.pageHeader}>
          <div>
            <span style={styles.eyebrow}>Admin Panel</span>
            <h1 style={styles.pageTitle}>Dashboard</h1>
          </div>
          <div style={styles.headerActions}>
            <button onClick={() => navigate("/admin-orders")} style={styles.ordersBtn}>
              📋 View Orders
            </button>
            <button onClick={logout} style={styles.logoutBtn}>
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)" }}>📦</div>
            <div>
              <div style={styles.statNum}>{statsLoading ? "..." : stats.totalProducts}</div>
              <div style={styles.statLabel}>Total Products</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>🛒</div>
            <div>
              <div style={styles.statNum}>{statsLoading ? "..." : stats.totalOrders}</div>
              <div style={styles.statLabel}>Total Orders</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "rgba(0,255,163,0.1)", border: "1px solid rgba(0,255,163,0.2)" }}>👥</div>
            <div>
              <div style={styles.statNum}>{statsLoading ? "..." : stats.totalCustomers}</div>
              <div style={styles.statLabel}>Customers</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "rgba(255,184,77,0.1)", border: "1px solid rgba(255,184,77,0.2)" }}>💰</div>
            <div>
              <div style={{ ...styles.statNum, color: "#00ffa3" }}>
                {statsLoading ? "..." : "\u20B9" + stats.totalRevenue.toLocaleString()}
              </div>
              <div style={styles.statLabel}>Revenue</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            style={activeTab === "products" ? { ...styles.tab, ...styles.tabActive } : styles.tab}
            onClick={() => setActiveTab("products")}
          >
            Product List
          </button>
          <button
            style={activeTab === "add" ? { ...styles.tab, ...styles.tabActive } : styles.tab}
            onClick={() => setActiveTab("add")}
          >
            + Add Product
          </button>
        </div>

        {/* Add Product Form */}
        {activeTab === "add" && (
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>Add New Product</h2>
            <p style={styles.formSubtitle}>Fill in the details to add a new product to the store.</p>

            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label style={styles.label}>Product Name</label>
                <input
                  placeholder="e.g. Sony WH-1000XM5"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Price (₹)</label>
                <input
                  placeholder="e.g. 29999"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div style={{ ...styles.field, gridColumn: "1 / -1" }}>
                <label style={styles.label}>Image URL</label>
                <input
                  placeholder="https://images.unsplash.com/..."
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  style={styles.input}
                />
              </div>

              {image && (
                <div style={{ ...styles.field, gridColumn: "1 / -1" }}>
                  <label style={styles.label}>Preview</label>
                  <img src={image} alt="preview" style={styles.previewImg} onError={(e) => e.target.style.display = "none"} />
                </div>
              )}
            </div>

            <button
              onClick={addProduct}
              disabled={adding}
              style={{ ...styles.addBtn, ...(adding ? styles.addBtnLoading : {}) }}
            >
              {adding ? "Adding Product..." : "✓ Add Product"}
            </button>
          </div>
        )}

        {/* Products List */}
        {activeTab === "products" && (
          <div>
            {products.length === 0 ? (
              <div style={styles.emptyState}>
                <span style={{ fontSize: 48 }}>📦</span>
                <p style={{ color: "#5a6175", marginTop: 12 }}>No products yet. Add your first product!</p>
                <button onClick={() => setActiveTab("add")} style={styles.addFirstBtn}>Add Product →</button>
              </div>
            ) : (
              <div style={styles.productsTable}>
                <div style={styles.tableHeader}>
                  <span style={styles.th}>Product</span>
                  <span style={styles.th}>Price</span>
                  <span style={styles.th}>Actions</span>
                </div>

                {products.map((p) => (
                  <div key={p._id} style={styles.tableRow}>
                    <div style={styles.productCell}>
                      <img src={p.image} alt={p.name} style={styles.rowImg} />
                      <div>
                        <p style={styles.productName}>{p.name}</p>
                        <span style={styles.productBadge}>In Stock</span>
                      </div>
                    </div>

                    <div style={styles.priceCell}>
                      <span style={styles.priceVal}>₹{p.price}</span>
                    </div>

                    <div>
                      <button onClick={() => deleteProduct(p._id)} style={styles.deleteBtn}>
                        🗑 Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0a0c10" },
  container: { maxWidth: 1280, margin: "0 auto", padding: "40px 32px" },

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
  headerActions: { display: "flex", gap: 10 },
  ordersBtn: {
    padding: "10px 20px",
    background: "rgba(0,212,255,0.1)",
    border: "1px solid rgba(0,212,255,0.25)",
    color: "#00d4ff",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: "0.85rem",
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "10px 20px",
    background: "rgba(255,77,106,0.1)",
    border: "1px solid rgba(255,77,106,0.25)",
    color: "#ff4d6a",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: "0.85rem",
    cursor: "pointer",
  },

  // Stats
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 20,
    marginBottom: 36,
  },
  statCard: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: "20px 22px",
    display: "flex",
    alignItems: "center",
    gap: 16,
    transition: "all 0.2s ease",
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.4rem",
    flexShrink: 0,
  },
  statNum: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.6rem",
    color: "#e8eaf0",
    lineHeight: 1,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: "0.78rem",
    color: "#5a6175",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },

  // Tabs
  tabs: {
    display: "flex",
    gap: 4,
    background: "#111318",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: 4,
    marginBottom: 28,
    width: "fit-content",
  },
  tab: {
    padding: "10px 24px",
    background: "transparent",
    border: "none",
    color: "#5a6175",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: "0.88rem",
    cursor: "pointer",
    borderRadius: 8,
    transition: "all 0.2s ease",
  },
  tabActive: {
    background: "#1e2330",
    color: "#e8eaf0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  },

  // Form
  formCard: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    padding: "32px 36px",
    maxWidth: 700,
  },
  formTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.4rem",
    fontWeight: 700,
    color: "#e8eaf0",
    marginBottom: 6,
  },
  formSubtitle: { fontSize: "0.88rem", color: "#5a6175", marginBottom: 28 },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
    marginBottom: 24,
  },
  field: { display: "flex", flexDirection: "column", gap: 8 },
  label: {
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "#8b92a8",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  input: {
    padding: "12px 16px",
    background: "#111318",
    border: "1.5px solid rgba(255,255,255,0.08)",
    borderRadius: 10,
    color: "#e8eaf0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.92rem",
    outline: "none",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
    width: "100%",
  },
  previewImg: {
    height: 120,
    borderRadius: 10,
    objectFit: "cover",
    border: "1px solid rgba(255,255,255,0.08)",
  },
  addBtn: {
    padding: "13px 28px",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  addBtnLoading: { opacity: 0.6, cursor: "not-allowed" },

  // Products table
  productsTable: {
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    overflow: "hidden",
  },
  tableHeader: {
    display: "grid",
    gridTemplateColumns: "1fr 140px 120px",
    padding: "14px 24px",
    background: "#111318",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },
  th: {
    fontSize: "0.75rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: "#5a6175",
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "1fr 140px 120px",
    padding: "16px 24px",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    alignItems: "center",
    transition: "background 0.15s ease",
  },
  productCell: { display: "flex", alignItems: "center", gap: 14 },
  rowImg: { width: 48, height: 48, borderRadius: 10, objectFit: "cover", background: "#111318", flexShrink: 0 },
  productName: { fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "#e8eaf0", marginBottom: 4 },
  productBadge: {
    padding: "2px 8px",
    borderRadius: 100,
    fontSize: "0.68rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    background: "rgba(0,255,163,0.08)",
    color: "#00ffa3",
    border: "1px solid rgba(0,255,163,0.18)",
  },
  priceCell: {},
  priceVal: { fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#00ffa3" },
  deleteBtn: {
    padding: "7px 14px",
    background: "rgba(255,77,106,0.1)",
    border: "1px solid rgba(255,77,106,0.25)",
    color: "#ff4d6a",
    borderRadius: 8,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: "0.78rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  emptyState: { textAlign: "center", padding: "80px 0" },
  addFirstBtn: {
    marginTop: 16,
    padding: "12px 24px",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    color: "#0a0c10",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.9rem",
    cursor: "pointer",
  },
};

export default AdminDashboard;
