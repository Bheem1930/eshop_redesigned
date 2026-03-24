import { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [hovered, setHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    setAdding(true);
    await onAddToCart(product);
    setAdding(false);
  };

  return (
    <div
      style={{ ...styles.card, ...(hovered ? styles.cardHovered : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={styles.imgWrapper}>
        <img src={product.image} alt={product.name} style={styles.img} />
        <div style={styles.imgOverlay} />
      </div>

      {/* Content */}
      <div style={styles.body}>
        <div style={styles.badge}>Electronics</div>
        <h3 style={styles.name}>{product.name}</h3>

        <div style={styles.footer}>
          <div style={styles.price}>
            <span style={styles.rupee}>₹</span>
            <span style={styles.amount}>{product.price}</span>
          </div>

          {onAddToCart && (
            <button
              onClick={handleAdd}
              disabled={adding}
              style={{ ...styles.addBtn, ...(adding ? styles.addBtnLoading : {}) }}
            >
              {adding ? "Adding..." : "+ Cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: 240,
    background: "#1e2330",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    overflow: "hidden",
    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
    cursor: "default",
  },
  cardHovered: {
    transform: "translateY(-6px)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,212,255,0.15)",
    border: "1px solid rgba(0,212,255,0.2)",
  },
  imgWrapper: {
    position: "relative",
    height: 160,
    overflow: "hidden",
    background: "#111318",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.4s ease",
  },
  imgOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
    background: "linear-gradient(to top, rgba(30,35,48,1), transparent)",
  },
  body: {
    padding: "16px",
  },
  badge: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 100,
    fontSize: "0.7rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    background: "rgba(0,212,255,0.08)",
    color: "#00d4ff",
    border: "1px solid rgba(0,212,255,0.18)",
    marginBottom: 10,
  },
  name: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "1rem",
    color: "#e8eaf0",
    marginBottom: 14,
    lineHeight: 1.3,
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    display: "flex",
    alignItems: "baseline",
    gap: 2,
  },
  rupee: {
    fontSize: "0.85rem",
    color: "#00ffa3",
    fontWeight: 500,
  },
  amount: {
    fontSize: "1.25rem",
    fontWeight: 700,
    color: "#00ffa3",
    fontFamily: "'Syne', sans-serif",
  },
  addBtn: {
    padding: "8px 14px",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    border: "none",
    borderRadius: 8,
    color: "#0a0c10",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.8rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  addBtnLoading: {
    opacity: 0.6,
    cursor: "not-allowed",
  },
};

export default ProductCard;
