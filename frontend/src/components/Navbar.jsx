import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  if (!role) return null;

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <div style={styles.logo} onClick={() => navigate(role === "admin" ? "/admin" : "/products")}>
          <span style={styles.logoIcon}>⚡</span>
          <span style={styles.logoText}>E-Shop</span>
        </div>

        {/* Nav Links */}
        <div style={styles.links}>
          {role === "customer" && (
            <>
              <button
                onClick={() => navigate("/products")}
                style={isActive("/products") ? { ...styles.link, ...styles.linkActive } : styles.link}
              >
                Products
              </button>
              <button
                onClick={() => navigate("/cart")}
                style={isActive("/cart") ? { ...styles.link, ...styles.linkActive } : styles.link}
              >
                🛒 Cart
              </button>
              <button
                onClick={() => navigate("/orders")}
                style={isActive("/orders") ? { ...styles.link, ...styles.linkActive } : styles.link}
              >
                My Orders
              </button>
            </>
          )}

          {role === "admin" && (
            <>
              <button
                onClick={() => navigate("/admin")}
                style={isActive("/admin") ? { ...styles.link, ...styles.linkActive } : styles.link}
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate("/admin-orders")}
                style={isActive("/admin-orders") ? { ...styles.link, ...styles.linkActive } : styles.link}
              >
                All Orders
              </button>
            </>
          )}
        </div>

        {/* Right side */}
        <div style={styles.right}>
          {email && (
            <span style={styles.emailTag}>
              {email.split("@")[0]}
            </span>
          )}
          <span style={role === "admin" ? styles.roleBadgeAdmin : styles.roleBadge}>
            {role}
          </span>
          <button onClick={logout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(10, 12, 16, 0.9)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },
  inner: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "0 32px",
    height: 64,
    display: "flex",
    alignItems: "center",
    gap: 24,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    cursor: "pointer",
    marginRight: 16,
  },
  logoIcon: {
    fontSize: 22,
  },
  logoText: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.2rem",
    background: "linear-gradient(135deg, #00d4ff, #7c5cfc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-0.02em",
  },
  links: {
    display: "flex",
    gap: 4,
    flex: 1,
  },
  link: {
    padding: "8px 16px",
    background: "transparent",
    border: "none",
    color: "#8b92a8",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    fontWeight: 500,
    cursor: "pointer",
    borderRadius: 8,
    transition: "all 0.2s ease",
  },
  linkActive: {
    color: "#00d4ff",
    background: "rgba(0, 212, 255, 0.08)",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginLeft: "auto",
  },
  emailTag: {
    fontSize: "0.85rem",
    color: "#8b92a8",
  },
  roleBadge: {
    padding: "3px 10px",
    borderRadius: 100,
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    background: "rgba(0, 212, 255, 0.1)",
    color: "#00d4ff",
    border: "1px solid rgba(0, 212, 255, 0.25)",
  },
  roleBadgeAdmin: {
    padding: "3px 10px",
    borderRadius: 100,
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    background: "rgba(124, 92, 252, 0.15)",
    color: "#7c5cfc",
    border: "1px solid rgba(124, 92, 252, 0.3)",
  },
  logoutBtn: {
    padding: "7px 16px",
    background: "rgba(255, 77, 106, 0.1)",
    border: "1px solid rgba(255, 77, 106, 0.25)",
    color: "#ff4d6a",
    borderRadius: 8,
    cursor: "pointer",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: "0.82rem",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    transition: "all 0.2s ease",
  },
};

export default Navbar;
