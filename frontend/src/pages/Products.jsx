import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => { setProducts(data); setLoading(false); })
      .catch(() => { alert("Failed to load products"); setLoading(false); });
  }, []);

  const addToCart = async (product) => {
    const email = localStorage.getItem("email");
    if (!email) {
      alert("Please login first");
      navigate("/");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, product })
      });

      const data = await res.json();

      if (data.success) {
        alert("Product added to cart");
        navigate("/cart");
      } else {
        alert("Failed to add product");
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        {/* Page Header */}
        <div style={styles.header}>
          <div>
            <span style={styles.eyebrow}>Our Collection</span>
            <h1 style={styles.title}>Products</h1>
          </div>
          <div style={styles.countBadge}>
            {products.length} items
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={styles.loadingWrap}>
            <div style={styles.spinner} />
            <p style={styles.loadingText}>Loading products...</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && products.length === 0 && (
          <div style={styles.empty}>
            <span style={{ fontSize: 48 }}>📦</span>
            <p style={{ color: "#5a6175", marginTop: 12 }}>No products available yet.</p>
          </div>
        )}

        {!loading && (
          <div style={styles.grid}>
            {products.map((p, i) => (
              <div
                key={p._id}
                style={{
                  animation: `fadeInUp 0.4s ease both`,
                  animationDelay: `${i * 0.06}s`,
                }}
              >
                <ProductCard product={p} onAddToCart={addToCart} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0c10",
  },
  container: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "48px 32px",
  },
  header: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 48,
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
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2.4rem",
    fontWeight: 800,
    color: "#e8eaf0",
    letterSpacing: "-0.03em",
  },
  countBadge: {
    padding: "8px 18px",
    borderRadius: 100,
    background: "rgba(0,212,255,0.08)",
    border: "1px solid rgba(0,212,255,0.2)",
    color: "#00d4ff",
    fontSize: "0.85rem",
    fontWeight: 600,
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 24,
  },
  loadingWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 300,
    gap: 16,
  },
  spinner: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    border: "3px solid rgba(0,212,255,0.15)",
    borderTopColor: "#00d4ff",
    animation: "spin 0.8s linear infinite",
  },
  loadingText: {
    color: "#5a6175",
    fontSize: "0.9rem",
  },
  empty: {
    textAlign: "center",
    padding: "80px 0",
  },
};

export default Products;
