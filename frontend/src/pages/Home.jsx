import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* HERO */}
      <div className="hero">
        <div className="hero-bg-effects">
          <div className="glow-orb glow-1" />
          <div className="glow-orb glow-2" />
          <div className="grid-overlay" />
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-eyebrow">⚡ Next-Gen Electronics</span>
            <h1 className="hero-title">
              Welcome to<br />
              <span className="gradient-text">E-Shop</span>
            </h1>
            <p className="hero-desc">
              Buy the latest electronics at the best prices.<br />
              Fast delivery & fully secure payments.
            </p>

            <div className="hero-buttons">
              <button className="btn-hero-primary" onClick={() => navigate("/login")}>
                Shop Now →
              </button>
              <button className="btn-hero-outline" onClick={() => navigate("/register")}>
                Create Account
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-num">500+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">10k+</span>
                <span className="stat-label">Customers</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-img-ring" />
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
              alt="shopping"
              className="hero-img"
            />
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="features">
        <div className="features-header">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">Built for modern shoppers</h2>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{ background: "rgba(0, 212, 255, 0.1)", border: "1px solid rgba(0,212,255,0.2)" }}>
              🔒
            </div>
            <h3>Secure Login</h3>
            <p>Bank-grade encryption keeps your account and payments safe at all times.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ background: "rgba(124, 92, 252, 0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>
              🛒
            </div>
            <h3>Easy Shopping</h3>
            <p>Browse hundreds of products, add to cart, and checkout in seconds.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ background: "rgba(0, 255, 163, 0.1)", border: "1px solid rgba(0,255,163,0.2)" }}>
              🚀
            </div>
            <h3>Fast Delivery</h3>
            <p>Express shipping right to your doorstep. Track every step of the way.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
