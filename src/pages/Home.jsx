import React from "react";
import { ArrowRight, ShieldCheck, Truck, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page fade-in">
      <section className="hero">
        <div className="hero-left">
          <div className="pill">
            <Sparkles size={16} /> New Season Collection
          </div>
          <h1>
            Shop smart. <span className="grad">Look premium.</span>
          </h1>
          <p className="muted">
            LushCart is a beautiful demo e-commerce website made with React
            Router, Context state management, and react-hook-form.
          </p>

          <div className="row gap">
            <button
              className="btn"
              onClick={() => navigate("/contact")}
              type="button"
            >
              Contact Us <ArrowRight size={18} />
            </button>
            <button
              className="btn ghost"
              onClick={() => navigate("/about")}
              type="button"
            >
              Learn More
            </button>
          </div>

          <div className="hero-features">
            <div className="feature">
              <Truck size={18} />
              <div>
                <b>Fast Delivery</b>
                <div className="muted small">24-48 hours (demo)</div>
              </div>
            </div>
            <div className="feature">
              <ShieldCheck size={18} />
              <div>
                <b>Secure Checkout</b>
                <div className="muted small">Safe UI flow</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80"
              alt="Shopping"
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="row between">
          <h2>Store Preview</h2>
          <span className="muted small">
            A quick look at the shopping experience
          </span>
        </div>

        <div className="video-card">
          <div className="video-wrap">
            <iframe
              src="https://www.youtube.com/embed/zaqJOqQdva0?rel=0&modestbranding=1"
              title="Ecommerce Store Preview"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <div className="video-meta">
            <h3 className="h2">Smooth UI • Fast Cart • Modern Product Cards</h3>
            <p className="muted small">
              This is an embedded video using iframe (assignment requirement).
              Fully responsive on mobile.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="row between">
          <h2>Featured Products</h2>
          <button
            className="btn ghost"
            onClick={() => navigate("/faqs")}
            type="button"
          >
            FAQs
          </button>
        </div>

        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
